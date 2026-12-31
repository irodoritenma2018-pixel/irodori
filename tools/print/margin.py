# B5のPDFを、周囲に白い余白を付けた版にする: python3 margin.py 入力.pdf 出力.pdf
import sys
from pypdf import PdfReader,PdfWriter,Transformation
W,H=182*72/25.4,257*72/25.4; k=.93
p=PdfReader(sys.argv[1]).pages[0]; w=PdfWriter(); q=w.add_blank_page(W,H)
q.merge_transformed_page(p,Transformation().scale(k).translate(W*(1-k)/2,H*(1-k)/2)); w.write(sys.argv[2])
