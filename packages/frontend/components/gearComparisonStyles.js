// Scoped to the web route so the app's fixed navigation and other tools keep their layout.
export default `
.gc-page {min-height:0; flex:1; overflow-y:auto; font:16px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif; color:var(--ink); background:var(--page)}
.gc-page *, .gc-page *::before {box-sizing:border-box}
.gc-page [hidden] {display:none!important}
.gc-page h1,.gc-page h2,.gc-page p {margin:0}
.gc-page h1,.gc-popular h2 {font:italic 800 clamp(32px,4vw,48px)/1.1 Forge,Impact,sans-serif; text-transform:uppercase; letter-spacing:-.02em}
.gc-page h2 {font-size:23px}
.gc-page p {color:var(--muted); line-height:1.55}
.gc-page a,.gc-page button {color:inherit; font:inherit}
.gc-page a {text-decoration:none; color:var(--link)}
.gc-page a:hover {text-decoration:underline}
.gc-page button,.gc-page .gc-back,.gc-page input {display:inline-flex; align-items:center; gap:9px; justify-content:center; padding:10px 16px; border:1px solid var(--line); border-radius:9px; background:var(--surface); color:var(--ink); cursor:pointer; font-size:15px; font-weight:550; min-height:44px}
.gc-page input {font:inherit; min-width:0; cursor:text; background:var(--page); text-align:left}
.gc-page input::placeholder {color:var(--muted)}
.gc-page button:disabled {cursor:default}
.gc-page button:enabled:hover,.gc-page .gc-back:hover {border-color:var(--hover); text-decoration:none}
.gc-page button[aria-pressed=true] {border-color:var(--link); color:var(--link)}
.gc-page :focus-visible {outline:2px solid var(--link); outline-offset:3px}
.gc-page svg {flex:none}
.gc-page small,.gc-muted {display:block; font-size:14px; color:var(--muted); font-weight:400}
.gc-page small {margin-top:3px}
.gc-content {margin:auto; max-width:1140px; padding:24px 28px 80px}
.gc-between,.gc-actions {display:flex; align-items:center; gap:12px; flex-wrap:wrap}
.gc-between {justify-content:space-between}
.gc-title {margin:26px 0 8px}
.gc-page .gc-random {background:#c32121; color:white; border:0; padding:12px 19px}
.gc-page .gc-random:hover {background:#a91616}
.gc-page .gc-link {padding:4px 0; min-height:36px; border:0; color:var(--link); background:none; font-size:14px}
.gc-page .gc-link:hover {text-decoration:underline}
.gc-selectors {display:grid; grid-template-columns:minmax(0,1fr) 44px minmax(0,1fr); align-items:center; gap:16px; margin:24px 0 4px}
.gc-selectors>button {border-radius:50%; padding:0}
.gc-selectors>button:disabled {color:var(--muted); background:none}
.gc-page .gc-trigger,.gc-options button {display:flex; justify-content:flex-start; text-align:left; width:100%; gap:16px; padding:20px; border-radius:14px}
.gc-page .gc-trigger:hover {border-color:var(--link)}
.gc-trigger>svg,#gc-pairings>a>svg {margin-left:auto; color:var(--muted)}
.gc-trigger strong {font-size:19px}
.gc-photo,.gc-plus {width:56px; height:56px; border-radius:50%; object-fit:cover; flex:none}
.gc-plus {display:grid; place-items:center; background:var(--page); color:var(--link); border:1px dashed var(--hover)}
.gc-page dialog {max-height:90dvh; width:min(440px,94vw); border-radius:18px; border:1px solid var(--line); background:var(--surface); color:var(--ink); padding:0}
.gc-page dialog::backdrop {background:rgba(0,0,0,.62)}
.gc-picker {display:flex; flex-direction:column; padding:16px 18px; gap:12px; max-height:84dvh}
.gc-picker .gc-between button {padding:8px; width:44px}
.gc-picker input {flex:none}
.gc-options {overflow:auto; overscroll-behavior:contain; height:min(440px,55dvh); padding:4px}
.gc-options button {padding:10px 6px; border:0; border-radius:8px; gap:12px}
.gc-options button:enabled:hover {background:var(--page)}
.gc-options img {width:42px; height:42px}
.gc-popular {margin:38px 0 0}
.gc-popular h2 {font-size:28px}
#gc-pairings {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 36px; margin-top:12px}
#gc-pairings>a {display:flex; gap:16px; padding:18px 4px 18px 0; border-top:1px solid var(--line); align-items:center; color:inherit; text-decoration:none}
#gc-pairings>a:hover strong,#gc-pairings>a:hover svg {color:var(--link)}
#gc-pairings strong {font-size:17px}
#gc-pairings strong span {font-weight:400; color:var(--muted)}
#gc-pairings small {color:var(--gold); margin:0}
.gc-twins {flex:none; display:flex}
.gc-twins img {width:52px; height:52px; border:2px solid var(--page)}
.gc-twins img+img {margin-left:-14px}
.gc-about {border-top:1px solid var(--line); margin-top:24px; padding-top:24px}
.gc-about h2 {font-size:19px}
.gc-about p {max-width:80ch; margin:8px 0 12px}
.gc-controls {margin:6px 0 18px; gap:2px 16px}
.gc-share {font-size:14px; gap:0 16px}
.gc-share>a {color:var(--muted)}
.gc-share input {min-width:120px; max-width:100%}
.gc-columns {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:28px; overflow-wrap:anywhere}
.gc-breakdown>.gc-columns:first-child {padding:20px 24px; border:1px solid var(--line); border-radius:12px; background:var(--surface)}
.gc-breakdown>.gc-columns:first-child strong {display:block; font-size:30px; margin-top:12px; font-variant-numeric:tabular-nums}
.gc-breakdown>.gc-columns:first-child a {font-weight:650}
.gc-breakdown>p {font-size:14px; margin:12px 0 30px}
.gc-breakdown h2 {margin-bottom:14px}
.gc-labels {position:sticky; top:0; z-index:1; padding:14px 0; border-block:1px solid var(--line); background:var(--page)}
.gc-breakdown details {border-bottom:1px solid var(--line); padding:0 0 4px}
.gc-page summary {cursor:pointer; padding:14px 0; font-weight:600}
.gc-breakdown summary {display:flex; align-items:center; gap:16px; color:var(--gold)}
.gc-breakdown summary::-webkit-details-marker {display:none}
.gc-breakdown summary small {font-size:13px; margin:0}
.gc-breakdown summary svg {margin-left:auto; color:var(--muted)}
.gc-breakdown details[open] summary svg {transform:rotate(180deg)}
.gc-breakdown details .gc-columns {padding-bottom:12px}
.gc-breakdown details small a {display:inline-block; padding:6px 0}
.gc-breakdown>small {margin-top:12px}
.gc-extra h2 {font-size:20px; margin:26px 0 14px}
.gc-extra input {flex:1}
.gc-extra p {overflow-wrap:anywhere; margin-top:12px}
.gc-extra form {margin-top:10px}
@media(max-width:900px) {
  #gc-pairings {grid-template-columns:1fr}
  .gc-title h1 {font-size:34px}
}
@media(max-width:660px) {
  .gc-content {padding:16px 16px 70px}
  .gc-page h1 {font-size:clamp(28px,8vw,36px)}
  .gc-picker h2 {font-size:19px}
  .gc-title {margin:24px 0 6px}
  .gc-title .gc-random {padding:10px 14px; min-height:40px; font-size:14px; position:absolute; top:18px; right:16px}
  .gc-content {position:relative}
  .gc-page p {font-size:15px}
  .gc-selectors {grid-template-columns:minmax(0,1fr); grid-template-rows:auto 0 auto; gap:8px; margin-top:20px}
  .gc-page .gc-trigger {padding:12px 14px; gap:12px}
  .gc-trigger strong {font-size:16px}
  .gc-trigger small {font-size:13px}
  .gc-photo,.gc-plus {width:44px; height:44px}
  .gc-selectors>button {position:relative; z-index:1; justify-self:end; margin-right:12px; transform:rotate(90deg); height:40px; width:40px; min-height:40px; background:var(--page); border-color:var(--hover)}
  .gc-selectors>button:disabled {visibility:hidden}
  .gc-popular {margin-top:28px}
  .gc-popular h2 {font-size:22px}
  #gc-pairings {margin-top:6px}
  #gc-pairings>a {gap:10px; padding:14px 0}
  #gc-pairings strong {font-size:15px}
  #gc-pairings small {font-size:13px}
  .gc-twins img {height:42px; width:42px}
  .gc-columns {gap:14px; font-size:14px}
  .gc-breakdown>.gc-columns:first-child {padding:14px}
  .gc-breakdown>.gc-columns:first-child strong {font-size:23px}
  .gc-breakdown>.gc-columns:first-child small {font-size:12px}
  .gc-breakdown>p {font-size:13px}
}
@media(max-width:360px) {
  .gc-page .gc-back {padding-inline:10px; font-size:14px}
  .gc-title .gc-random {font-size:13px; padding-inline:10px}
  .gc-title .gc-random svg {display:none}
  .gc-popular h2 {font-size:19px}
  #gc-pairings>a>svg {display:none}
}
`;
