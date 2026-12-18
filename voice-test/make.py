# Voice test only (branch voice-sample): times free voices on a GitHub runner's CPU.
import sys, time, json, subprocess
SHORT = ("Here's a strange thing about prices. When a central bank raises interest rates, it isn't trying to make you poorer. "
         "It's trying to make borrowing a little dearer, so that people and companies slow down just enough for prices to stop running ahead.")
LONG = SHORT + (" The catch is timing. A rate rise takes months to reach the shop shelf, so the bank is always steering by a map that is "
        "half a year old. Raise too little and prices keep climbing. Raise too much and jobs start to disappear. That is why every "
        "decision comes with a long statement: the bank is trying to move what people expect, not only what they pay.")
out = {}
which = sys.argv[1]
if which == 'chatterbox':
    import torch, torchaudio as ta
    torch.set_num_threads(4)
    from chatterbox.tts_turbo import ChatterboxTurboTTS as M
    t = time.time(); m = M.from_pretrained(device='cpu'); out['load_s'] = round(time.time()-t, 1)
    for name, txt in (('short', SHORT), ('long', LONG)):
        t = time.time(); wav = m.generate(txt); g = time.time()-t
        d = wav.shape[-1]/m.sr
        out[name] = {'chars': len(txt), 'gen_s': round(g, 1), 'audio_s': round(d, 1)}
        ta.save(f'voice-test/chatterbox-{name}.wav', wav, m.sr)
print(json.dumps(out))
