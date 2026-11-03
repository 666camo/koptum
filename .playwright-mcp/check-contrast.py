from pathlib import Path

def luminance(h):
 c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
 c=[v/12.92 if v<=0.04045 else ((v+0.055)/1.055)**2.4 for v in c]
 return sum(a*b for a,b in zip(c,[.2126,.7152,.0722]))
for fg,bg in [('704900','e6d9c7'),('66533c','e6d9c7'),('f1eee7','8e5d00'),('352714','f1eee7')]:
 a,b=sorted([luminance(fg),luminance(bg)])
 ratio=(b+.05)/(a+.05)
 assert ratio>=4.5,(fg,bg,ratio)
 print(f'#{fg} on #{bg}: {ratio:.2f}:1')
