from hfkit import *
from cb import *

# WF-16 Certificate (phone view). K-D22 (content: name, date, serial, tenant, QR; no signatory, no expiry), K-D23 (English and Hindi).
def view(name, hname, intro, hintro):
    body = (f'<h1 class="cx-title" data-hi="बधाई हो!">Congratulations!</h1>'
            f'<div class="cx-asst"><span class="cx-avatar" aria-hidden="true">M</span><div style="min-width:0"><div class="cx-asst-name">Mitra <span>· AI assistant</span></div><div class="cx-asst-text" data-hi="{E(hintro)}">{intro}</div></div></div>'
            f'{cert(name, hname)}'
            f'<p class="cx-note"><span data-hi="नाम और तारीख़">Name and date</span> · <span data-hi="क्रम संख्या">Serial number</span> {ref("K-D22")} {ref("K-D23")}</p>')
    act = (btn('View full certificate', L(17), hi='पूरा प्रमाणपत्र देखें') + btn('Share', L(18), sec=True, hi='साझा करें') + btn('Back to home', L(5), sec=True, hi='होम पर वापस'))
    return body, act


m, ma = view('Amit Verma', 'अमित वर्मा', 'You did it, Amit! You are now Safety Ready. Keep your certificate and share it with your family.', 'आपने कर दिखाया, अमित! अब आप सुरक्षा के लिए तैयार हैं। अपना प्रमाणपत्र संभालकर रखें और परिवार के साथ साझा करें।')
h, ha = view('Amit Verma', 'अमित वर्मा', 'You did it, Amit! You are now Safety Ready. Keep your certificate and share it with your family.', 'आपने कर दिखाया, अमित! अब आप सुरक्षा के लिए तैयार हैं। अपना प्रमाणपत्र संभालकर रखें और परिवार के साथ साझा करें।')
l, la = view('Amit Kumar Verma Singh Bhardwaj Choudhary', 'अमित कुमार वर्मा सिंह भारद्वाज चौधरी', 'You did it, Amit! You are now Safety Ready. A long name wraps onto more lines and is never cut.', 'आपने कर दिखाया, अमित! अब आप सुरक्षा के लिए तैयार हैं।')
cxpage(16, 'Certificate (phone view)', 'certificate-', 'wf-16-certificate-phone-view.html',
       [('main', 'Main view', m, ma), ('hindi-text', 'Hindi text', h, ha), ('long-name', 'Long name', l, la)],
       'The earned certificate on the phone, with name, date, serial number and QR.')
