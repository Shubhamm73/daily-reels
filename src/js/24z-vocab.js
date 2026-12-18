/* What the app can draw, read by scripts/vocab.cjs so the day checker always matches the app. */
globalThis.DR_VOCAB=()=>({cardFields:Object.keys(san({})),scenes:Object.keys(SC).filter(k=>k!='line'),poemScenes:Object.keys(SP),kitSets:Object.keys(KSET),kitSkies:Object.keys(KSKY),kitParts:Object.keys(KP),charts:Object.keys(V),chartForms:Object.keys(CF),ty:Object.keys(TY),headlineFx:HDS.slice(),props:PROPS.slice(),icons:Object.keys(IIC),tones:Object.keys(TPAL),poemMotifs:Object.keys(LPOEM),lineCharts:Object.keys(LCH).filter(k=>!['icon','trolley','crowd'].includes(k))});
/* one card's timeline picture as SVG, for scripts/picture_sheet.cjs (no browser needed) */
globalThis.DR_PICTURE=p=>{prep(p);return mainArt(p)};
