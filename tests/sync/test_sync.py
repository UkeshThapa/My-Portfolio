from copy import deepcopy
import sys

import httpx
import pytest
import yaml
from scripts import sync

FIX = sync.ROOT / 'tests/fixtures'


def inputs():
    return sync.read(FIX/'source.json'), [yaml.safe_load((FIX/(key+'.yaml')).read_text()) for key in ('publications','grants')]


def test_offline_repeat(tmp_path, monkeypatch):
    monkeypatch.setattr(httpx.Client,'get',lambda *args:pytest.fail("Fixture attempted HTTP"))
    results=[]
    for number in range(2):
        dest=tmp_path/str(number)
        monkeypatch.setattr(sys,'argv',['sync','--fixtures',str(FIX),'--output',str(dest)])
        sync.main()
        results.append({f.name:f.read_bytes() for f in dest.iterdir()})
    assert results[0]==results[1]
    p=sync.read(dest/'publications.json')
    assert len(p)==2 and p[0]['summary']=='Example reviewed summary.'
    g=sync.read(dest/'grants.json')
    assert len(g)==1 and 'public_amount' not in g[0]


def test_corrections_and_failures():
    source,manual=inputs()
    first=sync.reconcile(source,[[],[]],manual,'fixed')
    prev=[first['publications'],first['grants']]
    edited=deepcopy(manual)
    edited[0][0]['year']=2023
    updated=sync.reconcile(source,prev,edited,'fixed')['publications'][0]
    assert updated['slug']==prev[0][0]['slug'] and updated['year']==2023
    with pytest.raises(ValueError,match="Empty"):
        sync.reconcile({'papers':[],'funding':[]},prev,manual,'fixed')
    edited[1][0].update(start_date="2026-01-02",end_date="2025-01-01")
    with pytest.raises(ValueError,match="dates"):
        sync.reconcile(source,prev,edited,'fixed')


def test_missing_crossref_and_timeout(monkeypatch):
    with httpx.Client(transport=httpx.MockTransport(lambda req:httpx.Response(404))) as client:
        assert sync.request(client,'https://example.org/work',True)=={}
    calls=[]
    def timeout(req):
        calls.append(req.url)
        raise httpx.ReadTimeout('fixture')
    monkeypatch.setattr(sync.time,'sleep',lambda _:None)
    with httpx.Client(transport=httpx.MockTransport(timeout)) as client, pytest.raises(httpx.ReadTimeout):
        sync.request(client,'https://example.org/works')
    assert len(calls)==3


def test_grant_alias():
    source,manual=inputs()
    manual[1].append({**manual[1][0],"id":"later-import"})
    result=sync.reconcile(source,[[],[]],manual,"fixed")
    assert [g['id'] for g in result['grants']]==['fixture-grant']


def test_draft_suppression_and_doi_only_override():
    source, manual = inputs()
    manual[1] = []
    previous = sync.reconcile(source,[[],[]],manual,'fixed')['publications']
    manual[0] = [{'id':'fixture-paper','year':2021},{'doi':'10.0000/example','venue':'Corrected venue'}]
    updated = sync.reconcile(source,[previous,[]],manual,'fixed')['publications'][0]
    assert (updated['doi'],updated['year'],updated['venue']) == ('10.0000/example',2021,'Corrected venue')
    manual[0].append({'doi':'10.0000/example','draft':True})
    fresh = sync.reconcile(source,[previous,[]],manual,'fixed')
    assert [p['id'] for p in fresh['publications']]==['orcid:3']


def test_schema_and_private_fields():
    source,manual=inputs()
    source['papers'][1]['authors'][0]['private_email']='private'
    result=sync.reconcile(source,[[],[]],manual,'fixed')
    assert result['publications'][0]['authors']==[{'name':'Example Author'}]
    assert result['grants'][0]['start_date'] is None
    assert result['grants'][0]['draft'] is False
    for field,bad in [('code_url','javascript:alert(1)'),('published','2025-02-30'),('year',True)]:
        with pytest.raises(ValueError):
            sync.reconcile(source,[[],[]],[[{**manual[0][0],field:bad}],manual[1]],'fixed')


@pytest.mark.parametrize('status',[200,404,403])
def test_live_parsing(status):
    def handler(req):
        path=req.url.path
        if req.url.host=='api.crossref.org':
            return httpx.Response(status,json={'message':{'title':['Publisher title'],'published':{'date-parts':[[2023]]},'author':[{'family':'Author','given':'Publisher'}]}})
        if path.endswith('/works'):
            data={'group':[{'work-summary':[{'put-code':1}]}]}
        elif path.endswith('/fundings'):
            data={'group':[{'funding-summary':[{'put-code':4}]}]}
        else:
            data={'title':{'title':{'value':'Source title'}},'publication-date':{'year':{'value':'2021'}},'contributors':{'contributor':[{'credit-name':{'value':'Source Author'}}]},'external-ids':{'external-id':[{'external-id-type':'doi','external-id-value':'10.0000/example'}]}}
        return httpx.Response(200,json=data)
    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        if status==403:
            with pytest.raises(httpx.HTTPStatusError):
                sync.live(client,'0000-0000-0000-0000')
        else:
            source=sync.live(client,'0000-0000-0000-0000')
            assert source['funding']==['4']
            p=source['papers'][0]
            assert (p['title'],p['year'])==(('Publisher title',2023) if status==200 else ('Source title',2021))


def test_accepted_identifier_conflict_keeps_snapshot():
    source,manual=inputs()
    old=sync.reconcile(source,[[],[]],manual,'fixed')['publications']
    source['papers']=[{**source['papers'][1],'source_id':'3','title':'Uncertain correction'}]
    result=sync.reconcile(source,[old,[]],[[],[]],'fixed')
    assert result['publications']==old
    assert 'Ambiguous paper identifier' in result['review']['pending']
