ग्रामपंचायत धावरी बु. — GitHub Pages + Pages CMS

या पॅकेजमध्ये PDF WebsiteGuideline_compressed.pdf मधील मुख्य अपेक्षा समाविष्ट केल्या आहेत:
- सरकारी शैलीतील लोगो/ब्रँडिंगसाठी placeholder, मराठी + English
- मुख्यपृष्ठ, गावाची माहिती, विकासकामे, योजना, सूचना/परिपत्रके
- पायाभूत सुविधा, आर्थिक पारदर्शकता, नागरिक सेवा
- गावाची ओळख/संस्कृती, रोजगार, शिक्षण/युवक, तक्रार/अभिप्राय, पर्यावरण
- शोध, सोशल/शासकीय दुवे, मोबाइल प्रतिसादक्षम डिझाइन
- Pages CMS मधून विकासकामे आणि नवीन उपक्रमांचे फोटो अपलोड

महत्त्वाच्या सूचना:
1) हा तयार केलेला प्रारंभिक website package आहे; अद्याप तुमच्या GitHub repository मध्ये थेट बदल केलेले नाहीत.
2) तुमच्या आधीच्या gp-dhawari repository मध्ये हे files upload/replace करावेत.
3) GitHub Free वापरत असल्यास GitHub Pages साठी repository Public असणे आवश्यक आहे. वेबसाइटवरील सर्व सामग्री सार्वजनिक दिसते. गोपनीय कागदपत्रे, नागरिकांची वैयक्तिक माहिती, आधार/बँक तपशील इथे ठेवू नका.
4) Pages CMS: https://app.pagescms.org/ येथे GitHub ने Sign in करा, GitHub App install करा आणि gp-dhawari repository निवडा. `.pages.yml` आधीपासून दिलेले आहे.
5) Pages CMS मधील Save केल्यावर GitHub repository मध्ये commit होईल. GitHub Pages deploy पूर्ण झाल्यावर वेबसाइट अपडेट होईल.
6) Admin Login साठी Pages CMS हा GitHub-आधारित प्रवेश आहे. हा ग्रामपंचायतचा स्वतंत्र username/password login नाही. Collaborators ना ई-मेलने invite करता येते; त्यांना फक्त CMS मध्ये दिलेले content/media edit करता येते. GitHub write permission काळजीपूर्वक द्या.
7) फोटो फक्त public/uploads/development आणि public/uploads/initiatives या दोन फोल्डरमध्ये ठेवण्याचा हेतू आहे. CMS मध्ये फोटो field दोन्ही यादीत आहे. फोटो शक्यतो WebP/JPG आणि 500 KB च्या आसपास compress करा.
8) गावाची लोकसंख्या, कुटुंबे, साक्षरता, पदाधिकारी, फोन, ई-मेल, योजना आकडे, खर्च, कामाची माहिती इ. कोणतीही अप्रमाणित माहिती भरलेली नाही. `माहिती अद्ययावत करणे बाकी` अशी ठिकाणे अधिकृत नोंदी तपासून बदला.
10) PDF मधील फोटो/पदाधिकारी/शासन लोगो यांचे फोटो/प्रतिमा येथे बनावट म्हणून वापरलेले नाहीत. अधिकृत व अद्ययावत प्रतिमा मिळाल्यावर जोडा.

GitHub Pages:
Repository → Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save.
जर GitHub Actions workflow आधीच निवडलेला असेल तर तो तसाच ठेवून workflow तपासा.

Domain:
gpdhawari.in साठी DNS configuration वेगळी करावी लागेल. Domain उपलब्ध/नोंदणीकृत आहे असे या पॅकेजमधून गृहीत धरू नये.

Package files:
- index.html
- style.css
- script.js
- data/site.json
- .pages.yml
- public/uploads/development/
- public/uploads/initiatives/
