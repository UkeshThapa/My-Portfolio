export const preview = import.meta.env.DEV && process.env.PORTFOLIO_PREVIEW === '1';
export const today = new Intl.DateTimeFormat('en-CA', {year:'numeric', month:'2-digit', day:'2-digit', timeZone:'Asia/Kathmandu'}).format(new Date());
