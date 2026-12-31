import { createHash } from 'node:crypto'

export const inlineScripts = {
  enhancementFlag: "document.documentElement.classList.add('js')",
  analyticsChoice:
    "(()=>{const choice=new URLSearchParams(window.location.search).get('analytics');try{if(choice==='off')window.localStorage.setItem('umami.disabled','1');if(choice==='on')window.localStorage.removeItem('umami.disabled')}catch{return}})()",
} as const

export const inlineScriptHashes = (): Array<`sha256-${string}`> =>
  Object.values(inlineScripts).map(
    (code) =>
      `sha256-${createHash('sha256').update(code).digest('base64')}` as const,
  )
