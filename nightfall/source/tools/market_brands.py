# Paints made-up names over the real ones in the picture of the shop fronts.
# python3 tools/market_brands.py  (reads the picture in ../assets, writes textures/market.webp)
from PIL import Image,ImageDraw,ImageFont,ImageFilter
im=Image.open('../assets/market-DRZ64UfT.webp').convert('RGB')
F='/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
def patch(box,text,ink,ground=None,italic=False,size=None):
    x0,y0,x1,y1=box;w,h=x1-x0,y1-y0;part=im.crop(box)
    if ground is None:  # the colours along its own upper and lower edge, drawn together
        top,bot=[part.crop((0,y,w,y+2)).resize((1,1),Image.BOX).getpixel((0,0)) for y in (0,h-2)]
    else: top=bot=ground
    new=Image.new('RGB',(w,h));d=ImageDraw.Draw(new)
    for y in range(h):d.line((0,y,w,y),fill=tuple(int(a+(b-a)*y/max(1,h-1)) for a,b in zip(top,bot)))
    if text:
        s=size or int(h*.8);f=ImageFont.truetype(F,s)
        while f.getlength(text)>w*.94:s-=1;f=ImageFont.truetype(F,s)
        layer=Image.new('L',(w,h));ImageDraw.Draw(layer).text((w/2,h/2),text,font=f,fill=255,anchor='mm')
        if italic:layer=layer.transform((w,h),Image.AFFINE,(1,.22,-.11*h,0,1,0),Image.BICUBIC)
        new.paste(Image.new('RGB',(w,h),ink),(0,0),layer)
    mask=Image.new('L',(w,h));ImageDraw.Draw(mask).rectangle((2,2,w-3,h-3),fill=255);im.paste(new.filter(ImageFilter.GaussianBlur(.5)),(x0,y0),mask.filter(ImageFilter.GaussianBlur(1)))
# The stripes of a real chain go too: its green becomes amber
for box in [(128,630,1186,694),(28,632,110,736)]:
    r,g,b=im.crop(box).split();im.paste(Image.merge('RGB',(g,Image.blend(r,g,.55),b)),box)
WHITE=(238,244,248);BLUE=(24,78,160);RED=(196,24,36);CAN=(150,14,24)
patch((322,331,406,350),'MIZUHA',BLUE);patch((520,331,594,354),'HOMURA',RED);patch((730,331,794,356),'YORU',BLUE,italic=True);patch((900,331,984,361),'KAGE',WHITE,CAN,italic=True)
patch((300,512,384,560),'NEON COFFEE',WHITE,(26,42,92),size=17);patch((494,508,592,564),'HOMURA',WHITE,(126,18,28),size=22)
patch((716,510,788,570),'YORU 0%',BLUE,(196,200,204),italic=True,size=20);patch((874,508,986,574),'KAGE COLA',WHITE,(120,12,22),italic=True,size=20)
patch((550,640,752,678),'KONBINI 24',BLUE,(232,244,250));patch((55,674,106,706),'KONBINI',BLUE,(214,232,242));patch((576,708,603,932),'',WHITE,(38,60,64));patch((750,840,866,862),'',WHITE,(196,206,208));patch((1106,766,1166,788),'',WHITE,(90,40,44));patch((924,872,972,884),'',WHITE,(150,160,160))
im.save('textures/market.webp',quality=88,method=6);im.crop((0,312,1254,940)).save('/tmp/nf/brands.jpg')
