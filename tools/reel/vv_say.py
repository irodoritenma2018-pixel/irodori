import sys
from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
D='/tmp/claude-0/s/878839558914/scratchpad/vv/'
ort=Onnxruntime.load_once(filename=D+'voicevox_onnxruntime-linux-x64-1.23.2/lib/libvoicevox_onnxruntime.so.1.23.2')
s=Synthesizer(ort, OpenJtalk(D+'open_jtalk_dic_utf_8-1.11'))
for v in sys.argv[1].split(','):
    with VoiceModelFile.open(D+v+'.vvm') as m: s.load_voice_model(m)
sid=int(sys.argv[2]); text=sys.argv[3]; out=sys.argv[4]
sp=float(sys.argv[5]) if len(sys.argv)>5 else 1.0
q=s.create_audio_query(text,sid); q.speed_scale=sp
open(out,'wb').write(s.synthesis(q,sid))
