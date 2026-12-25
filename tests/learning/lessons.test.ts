import test from 'node:test';
import assert from 'node:assert/strict';
import {visibleLessons} from '../../src/components/learning/lessons';
test('lessons retain author order, languages and fallbacks while hiding private-only reading',()=>{
 const lesson={id:'one',language:'English',title:'Predict a value',resources:[],article_slug:'public'};
 const video={...lesson,id:'two',language:'Nepali',article_slug:null,youtube_id:'0123456789a'};
 const hidden={...lesson,id:'three',article_slug:'private'};
 assert.deepEqual(visibleLessons([lesson,hidden,video],new Set(['public'])),[lesson,video]);
});
