# NASAB Lab — Evidence Explorer

Open the static site over HTTPS or serve this folder with any static server. Deploy index.html, style.css and app.js together at the root or in a subdirectory. No build, installation, API, credentials or backend required for visitors.

اختر «ملفاتي» وأدخل الملفين بالترتيب نفسه في الاستعلام والمرشحين الأربعة. اضغط «قارن الملفات». لبدء مقارنة جديدة اختر «مسح الكل». الأمثلة مصطنعة ومعروفة الأصل. تغيير أي مدخل يلغي إجابة المثال.

Choose My files. Paste or import two corresponding files in each of Query and A–D, then Compare files. Use Clear all to reset. Editing a synthetic example removes its known answer. The examples illustrate that similarity does not establish immediate ancestry.

## Privacy and limits
All processing occurs in browser memory. The static host receives ordinary page and asset requests, never the entered code from this app. No analytics, network APIs, third-party dependencies, cookies or local storage. No source execution. Browser extensions, form restoration and device history are outside app control. Do not enter secrets. Close the tab when done.

يدخل الكود إلى ذاكرة المتصفح فقط. يتلقّى المضيف طلبات الصفحة وملفاتها الثابتة. لا ينفذ التطبيق الكود ولا يرسله أو يخزنه. قد يستعيد المتصفح محتوى النماذج. تجنب الأسرار وأغلق التبويب عند الانتهاء.

Ten nonblank UTF-8 text inputs. Import .py or .txt only, up to 32 KiB and 600 lines each. No additional files are read. Pasted text is measured as UTF-8. CR, LF and CRLF are equivalent and one final line terminator is ignored. Whitespace inside lines matters. The line diff uses a longest common subsequence. Token changes are positive and negative frequency differences for letter/underscore words, digit sequences and non-whitespace symbols. Comments and strings participate. No syntax validation or AST. The explorer cannot establish ancestry, rank candidates or run the separate historical model. No research metrics apply to this demo.
