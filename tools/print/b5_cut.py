# 元ポスターからイラストを切り出し、紙色を抜いた透過PNGにする: python3 b5_cut.py おみくじ.png 新年会.png 出力先
import sys, numpy as np
from PIL import Image, ImageFilter
A,B,O=sys.argv[1:4]
a=Image.open(A).convert('RGB');b=Image.open(B).convert('RGB')
def cut(im,box,name,masks=(),up=1,gold=None,flip=False):
    c=im.crop(box)
    if up>1: c=c.resize((c.width*up,c.height*up),Image.LANCZOS).filter(ImageFilter.UnsharpMask(up*1.0,130,2))
    v=np.asarray(c).astype(float)
    m=np.zeros(v.shape[:2],bool)
    yy,xx=np.mgrid[0:v.shape[0],0:v.shape[1]]; X=xx/up+box[0]; Y=yy/up+box[1]
    for x0,y0,x1,y1 in masks: m|=(X>=x0)&(X<x1)&(Y>=y0)&(Y<y1)
    if gold: 
        x0,y0,x1,y1=gold; m|=(X>=x0)&(X<x1)&(Y>=y0)&(Y<y1)&(v[...,0]-v[...,2]>45)
    lum=v.sum(2); paper=np.median(v[(lum>np.percentile(lum[~m],55))&~m],axis=0)
    v=np.clip(v/(paper*0.90),0,1); v[m]=1
    al=1-v.min(2); al=np.clip((al-.10)/.90,0,1)
    col=np.where(al[...,None]>0,(v-(1-al[...,None]))/np.maximum(al[...,None],1e-3),0).clip(0,1)
    from scipy import ndimage as nd
    lab,n=nd.label(nd.binary_dilation(al>.12,iterations=2)); sz=np.bincount(lab.ravel()); al[(sz[lab]<(500 if up>1 else 400))]=0; al[lab==0]=0
    r=Image.fromarray((np.dstack([col,al])*255).astype('uint8'),'RGBA')
    r.save(f'{O}/{name}.png')
k=2480/1200
s=lambda *t:tuple(int(q*k) for q in t)
cut(a,s(45,48,217,180),'sw_l'); cut(a,s(978,48,1152,165),'sw_r')
cut(a,s(0,416,1200,803),'art',[s(0,416,250,446),s(250,416,330,433),s(330,416,395,424),s(868,416,1200,436),s(0,785,276,803),s(803,785,1012,803)])
cut(b,(27,58,266,470),'sign',[(205,190,300,340),(192,190,300,480),(180,362,300,480),(170,395,300,480)],4,gold=(132,385,190,470))
cut(b,(595,278,902,466),'birds',[(590,270,742,352),(590,350,630,374)],4)
cut(b,(752,50,872,165),'star',(),4)
cut(b,(34,1500,150,1629),'kado',(),4)
