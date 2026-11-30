<div dir="rtl">

# الفصل 16: بطّل تكسر النمط
**Stop Breaking the Pattern** · الجزء التاني: الواجهة وعقل المستخدم (Minding the Design)

![Stop Breaking the Pattern](https://productdesignpsychology.com/assets/images/chapter-16.png)
*الصورة من كتاب [Product Design Psychology](https://productdesignpsychology.com/16-stop-breaking-the-pattern/) لـ Wouter de Bres*

## الفكرة في جملة
> الـ Predictive Processing معناه إن المستخدم دايماً بيخمّن اللي جاي. لما الواجهة تغيّر أنماطها كل شوية، الناس بتبطّأ، بتثق أقل، وبتصرف مجهود في التأكد من حاجات المفروض ماتحتاجش تتأكد منها.

**في الفصل ده:** [الشرح الكامل](#الشرح-الكامل) · [المصطلحات](#أهم-المصطلحات) · [ملخص سريع](#ملخص-سريع-للمراجعة)

## الشرح الكامل

**ليه ماينفعش تكسر الـ Pattern بتاعك كل شوية؟**

الفصل ده مرتبط جدًا بالفصول اللي فاتت، خصوصًا **Chapter 14: Intuitive Design Is a Lie** و **Chapter 15: Your UI Is Exhausting**.

الفكرة الأساسية هنا:

> **المستخدم مش بيتعامل مع الـ UI بس… هو بيتوقع الـ UI كمان.**

يعني المستخدم مش كل مرة بيفتح الشاشة بيبدأ من الصفر.  
هو بيبني في دماغه **Mental Model** عن المنتج، وبعد كده يبدأ يتوقع:

- الزر ده هيكون فين؟
- لو ضغطت هنا، إيه اللي هيحصل؟
- المصطلح ده معناه إيه؟
- الـ primary action بيكون فين؟
- الـ navigation بتشتغل إزاي؟
- الـ Save موجود فين؟

طالما توقعاته صحيحة → المستخدم يتحرك بسرعة وبدون تفكير.

لكن لما تكسر الـ pattern فجأة → المخ يقول:

> **"استنى… هنا حاجة مختلفة."**

وهنا يبدأ المستخدم يبطّأ، يبص تاني، ويتأكد.

---

### 1. الـ Brain مش بس بيستقبل… هو بيتوقع

دي أهم فكرة في الفصل.

إحنا أحيانًا بنتخيل إن المستخدم:

**يشوف الشاشة → يفهمها → يتفاعل معها.**

لكن الموضوع أقرب إلى:

**يتوقع → يشوف → يقارن → يتصرف.**

وده مرتبط بمفهوم:

##### Predictive Processing
**المعالجة التنبؤية**

المخ باستمرار بيعمل predictions عن اللي هيحصل بعد كده.

مثلاً:

أنت بتستخدم Gmail أو Figma أو أي SaaS لفترة طويلة.

لما تيجي تعمل Save، إيدك تقريبًا بتروح لمكان الزر قبل ما تبدأ تدور عليه بعينيك.

ليه؟

لأن المخ اتعلم:

> "في النوع ده من الشاشات، الـ Save غالبًا هنا."

فأنت مش بتبحث عن الزر كل مرة.

أنت بتستخدم **prediction**.

---

### 2. الـ Pattern بيخلي الـ UI أسرع

تخيل عندك 10 شاشات.

في كل شاشة الـ primary action موجود:

**Bottom Right**

المستخدم بعد شوية يتعلم الـ pattern.

فيبدأ يتعامل كده:

> "خلصت → بصيت تحت يمين → لقيت الـ CTA → كملت."

مفيش تحليل.

مفيش بحث.

مفيش سؤال.

وده جزء كبير من إحساس المستخدم إن المنتج:

> **Fast & Easy**

لكن لو عملت:

Screen 1 → Bottom Right  
Screen 2 → Top Right  
Screen 3 → Center  
Screen 4 → Icon only  
Screen 5 → Link

كل قرار ممكن يكون منطقي لوحده.

لكن كمجموعة؟

**المنتج نفسه أصبح غير predictable.**

---

### 3. إيه اللي بيحصل لما الـ Pattern يتكسر؟

المستخدم يدخل في:

##### Recalibration
**إعادة ضبط التوقعات**

يعني المخ كان عنده model:

> "الـ primary action بيكون هنا."

وفجأة:

> "مش هنا."

المخ يبدأ:

**Stop → Search → Interpret → Update Model → Continue**

وده بياخد وقت ومجهود.

وهنا نقدر نربطها جدًا بـ **Chapter 15 — Cognitive Load**.

في Chapter 15 قلنا:

> كل interpretation إضافي بيكلف المستخدم cognitive effort.

الفصل ده بيضيف حاجة مهمة:

> **كسر الـ pattern بيخلق interpretation من الأساس.**

---

### 4. مثال بسيط جدًا: Save vs Publish

المثال اللي في الفصل ممتاز.

تخيل إن عندك منتج SaaS.

في شاشة:

**Save**

وفي شاشة تانية:

**Publish**

لكن الاتنين فعليًا بيعملوا نفس الحاجة.

بالنسبة لك كمصمم:

> "آه، دي شاشة مختلفة شوية."

لكن المستخدم عنده مشكلة:

**هل Save = Publish؟**

ولا:

**Save = حفظ Draft؟**

و:

**Publish = إظهار المحتوى للمستخدمين؟**

هنا المشكلة مش في الـ UI visual.

المشكلة في:

##### Semantic Consistency
**الاتساق في المعنى والمصطلحات**

---

### 5. الـ Inconsistency مش بس شكل

ودي نقطة مهمة جدًا.

لما نقول **Consistency**، ناس كتير بتفكر في:

- spacing
- colors
- buttons
- typography
- icons

وده صحيح، لكن الفصل بيقول إن الأخطر أحيانًا هو:

##### Terminology Consistency
**اتساق المصطلحات**

مثلاً:

في الـ Sidebar:

> **Project**

في الـ Modal:

> **Workspace**

في الـ Settings:

> **Space**

وأنت كـ Designer عارف إن الثلاثة نفس الحاجة.

لكن المستخدم؟

هو ممكن يفكر:

> "هل الـ Project مختلف عن الـ Workspace؟"

وهنا أنت أجبرت المستخدم يعمل mental work مالوش لازمة.

---

### 6. Consistency بتقلل الـ Cognitive Load

وده بيربط Chapter 16 مباشرة بـ Chapter 15.

لو المستخدم تعلم:

> **Project = المكان اللي بشتغل فيه**

كل مرة يشوف كلمة Project، الـ brain عنده schema جاهز.

بدل ما يعمل:

**Read → Interpret → Compare → Understand**

يعمل:

**Recognize → Act**

وده أسرع.

نقدر نمثلها كده:

##### Consistent UI

**Pattern → Recognition → Prediction → Action**

##### Inconsistent UI

**Pattern → Break → Uncertainty → Re-check → Action**

---

### 7. وهنا يظهر مفهوم مهم جدًا: Trust

الفصل مش بيتكلم فقط عن السرعة.

هو بيتكلم عن:

##### Trust Calibration
**معايرة الثقة**

لو المنتج consistently بيعمل الحاجة اللي أتوقعها:

> "أنا فاهم المنتج ده."

فتزيد ثقتي فيه.

لكن لو:

مرة الزر يعمل حاجة،  
ومرة نفس الزر يعمل حاجة مختلفة،  
ومرة الـ terminology تتغير،  
ومرة الـ navigation تتحرك...

المستخدم يبدأ يتعامل بحذر.

مش بالضرورة يقول:

> "أنا مش واثق في المنتج."

لكن سلوكه يقول كده:

- يتأكد مرتين
- يقرأ أكثر
- يتوقف
- يجرب بحذر
- يتردد قبل الضغط

يعني:

> **Low Trust → More Checking → More Cognitive Load → Slower Interaction**

---

### 8. Windows Vista مثال قوي جدًا

الفصل استخدم مثال **Windows Vista User Account Control (UAC)**.

الفكرة كانت جيدة:

> قبل ما يحصل شيء potentially dangerous، النظام يسألك.

ده معناه:

**Warning = Something important is happening.**

لكن المشكلة إن التحذير ظهر كتير جدًا.

تعمل حاجة خطيرة؟

> Warning.

تعمل حاجة عادية؟

> Warning.

تغير setting؟

> Warning.

تفتح tool؟

> Warning.

بعد فترة المستخدم اتعلم:

> "آه، الـ popup ده بيظهر طول الوقت."

فبدأ يعمل:

**Click → Ignore**

بدل:

**Read → Evaluate → Decide**

وده خطير جدًا.

لأن الـ system نفسه علّم المستخدم إن الـ signal مش مهم.

---

### 9. ودي فكرة UX عميقة جدًا

##### If every interaction looks important, nothing feels important.

لو كل حاجة بتاخد:

- Red
- Warning
- Modal
- Confirmation
- Notification
- Alert

في النهاية:

**ولا حاجة هتحس إنها مهمة.**

وده ينطبق على حاجات كتير:

##### Notifications

لو كل notification urgent:

> 🔴 Urgent  
> 🔴 Important  
> 🔴 Action required  
> 🔴 New alert

المستخدم هيبدأ يتجاهلهم.

##### Error messages

لو كل حاجة:

> ⚠️ Error!

حتى الحاجة البسيطة جدًا،

المستخدم هيتعود على الـ signal.

---

### 10. Pattern مش معناه إن كل حاجة لازم تبقى متطابقة

ودي نقطة مهمة جدًا.

**Consistency ≠ Copy/Paste**

مش معنى إن كل screen لازم تكون نسخة من التانية.

المطلوب:

> **Consistency where users form expectations.**

يعني لو عنصر له نفس الوظيفة:

**حافظ على نفس pattern.**

لكن لو الوظيفة مختلفة فعلًا:

**ممكن تستخدم pattern مختلف.**

مثلاً:

**Delete**

ممكن يكون Red.

لكن:

**Save**

مش لازم يكون Red لمجرد إنك عايز تغير.

---

### 11. الـ Creativity مش عذر لكسر الـ Pattern

دي نقطة مهمة جدًا لأي Product Designer.

أحيانًا المصمم يقول:

> "أنا مش عايز أعمله زي باقي المنتجات."

أو:

> "ده conventional أوي."

أو:

> "عايز أعمل حاجة innovative."

المشكلة:

##### Familiar Pattern

المستخدم بالفعل عنده knowledge عنه.

لو استخدمت pattern مألوف:

**User Knowledge → Your Interface**

يعني أنت تستفيد من خبرته السابقة.

لكن لو اخترعت interaction جديدة:

**User → Learn → Understand → Remember**

أنت أضفت **Learning Cost**.

وده يرجعنا لـ Chapter 14:

> **Intuitive مش معناها inherently obvious. غالبًا معناها familiar.**

---

### 12. مثال: Navigation

تخيل تطبيق ecommerce.

كل المنتجات:

**Home → Categories → Product → Cart → Checkout**

والمستخدم متعود على navigation معينة.

أنت قررت:

> "خلينا نعمل Navigation مبتكرة جدًا."

ووضعت الـ main navigation في مكان غريب.

ممكن تكون beautiful جدًا.

لكن المستخدم محتاج يتعلمها.

هنا لازم تسأل:

> **What value does this innovation create?**

لو مفيش قيمة حقيقية تستحق الـ learning cost:

**يبقى أنت ضحيت بالusability من أجل originality.**

---

### 13. Screen-by-screen Design هي واحدة من أسباب المشكلة

الفصل قال حاجة مهمة جدًا:

المصمم غالبًا بيشتغل:

> Screen by Screen

يعني:

"الشاشة دي محتاجة layout كذا."

"المودال ده المساحة ضيقة، فهحط الـ action هنا."

"الشاشة دي مختلفة، فهنغير الـ terminology."

كل قرار منفرد ممكن يكون منطقي.

لكن المستخدم مش بيشوف:

> Screen A  
> Screen B  
> Screen C

كحاجات منفصلة.

هو بيبني:

##### Mental Model of the Product

يعني model واحد للمنتج كله.

---

### 14. مثال عملي جدًا ليك كـ Product Designer

افترض إنك بتصمم SaaS dashboard.

عندك 8 flows.

في Flow 1:

**Next → Bottom Right**

Flow 2:

**Continue → Bottom Right**

Flow 3:

**Proceed → Top Right**

Flow 4:

**Next → Icon Arrow**

Flow 5:

**Save & Continue → Bottom**

لو كلهم بيعملوا نفس الوظيفة:

**المنتج عنده 5 patterns لنفس الـ action.**

المستخدم مش هيقول:

> "الـ design system عنده inconsistency."

هو هيحس:

> "كل شاشة بتشتغل بطريقة مختلفة."

وده بالضبط الـ friction اللي المستخدم مش بيعرف يسميه.

---

### 15. الحل: Pattern Audit

الفصل اقترح تمرين بسيط جدًا لكنه قوي.

اختار **عنصر واحد فقط**.

مثلاً:

##### Primary Action

وروح لكل الشاشات.

وسجل:

| Screen | Position | Label | Type |
|---|---|---|---|
| Create | Bottom Right | Create | Button |
| Edit | Top Right | Save | Button |
| Settings | Bottom | Apply | Button |
| Modal | Center | Done | Button |
| Details | Icon | ✓ | Icon |

هنا هتبدأ تشوف المشكلة.

مش لازم تعمل:

> "Redesign the whole product."

أحيانًا الحل:

> **قرر Pattern واحد والتزم به.**

---

### 16. اعمل نفس الحاجة مع الـ Terminology

اختار concept.

مثلاً:

**Project**

وابحث عن كل الأماكن اللي بيتقال فيها نفس المفهوم:

- Project
- Workspace
- Space
- Board
- File
- Account

وبعدين اسأل:

> هل دي concepts مختلفة فعلًا؟

لو لأ:

**اختار كلمة واحدة.**

واستخدمها everywhere.

---

### 17. Design System هنا مش مجرد UI Library

وده مهم جدًا من منظور شغلك.

الـ Design System مش بس:

- Button
- Input
- Modal
- Colors
- Typography

لكن كمان:

##### Behavioral Consistency
**اتساق السلوك**

و:

##### Semantic Consistency
**اتساق المعنى**

و:

##### Interaction Patterns
**أنماط التفاعل**

يعني ممكن يكون عندك Button component ممتاز جدًا في Figma، لكن المنتج نفسه غير consistent لأن:

- نفس الـ action له labels مختلفة
- نفس الـ action له locations مختلفة
- نفس الـ state له behaviors مختلفة

---

### 18. Pattern → Prediction → Speed

خلينا نلخص العملية كلها:

**Repeated Pattern**

↓  

**User Learns It**

↓

**Mental Model / Schema**

↓

**Prediction**

↓

**Recognition**

↓

**Fast Interaction**

لكن لو كسرت الـ pattern:

**Pattern Break**

↓

**Prediction Error**

↓

**Uncertainty**

↓

**Re-check**

↓

**Cognitive Load**

↓

**Slower Interaction**

↓

**Lower Confidence**

---

### 19. أهم connection مع Chapter 14

Chapter 14 قال:

> **Recognition is learned.**

Chapter 16 بيقول:

> **Once users learn a pattern, don't randomly break it.**

يعني:

##### Chapter 14
المستخدم بيتعلم patterns → patterns تتحول إلى schemas → schemas تجعل الأشياء تبدو intuitive.

##### Chapter 16
لما المستخدم يبني schema → أنت مسؤول عن احترامه، إلا لو عندك سبب قوي تغيّره.

---

### 20. Connection مع Chapter 15

Chapter 15:

> **Don't make the user pay cognitive tax for problems the interface created.**

Chapter 16 مثال واضح جدًا على الـ cognitive tax.

لو الـ user عارف إن:

> Save موجود تحت يمين.

وبعدين نقلته فوق في شاشة واحدة بدون سبب حقيقي...

أنت جعلته يدفع cognitive tax لكي:

> يبحث عن شيء كان يجب أن يكون predictable.

---

### 21. Connection مع Chapter 13

Chapter 13:

**Signifiers**

بتقول للمستخدم:

> "ده قابل للضغط."

Chapter 16:

**Consistency**

بتقول:

> "وغالبًا هتلاقي الحاجة دي هنا، زي ما اتعودت."

يعني:

**Signifier = Where / How can I interact?**

**Consistency = What should I expect?**

---

### 22. Connection مع Chapter 12

Chapter 12 كان عن:

##### Defaults

أنت بتحدد الـ starting state.

Chapter 16:

##### Patterns

أنت بتحدد expectations.

في الحالتين أنت بتأثر على المستخدم بدون ما تقول له:

> "أنا بأثر عليك."

وده جزء أساسي من Product Design Psychology:

**Design doesn't only tell users what to do.  
It teaches them what to expect.**

---

### 23. أهم سؤال في Design Review

بدل:

> **"Is this design better?"**

اسأل:

> **"Does this behave like the rest of the product?"**

وبدل:

> "هل الزر ده شكله حلو؟"

اسأل:

> "هل المستخدم هيعرف يتوقع إيه هيحصل لما يضغطه؟"

وبدل:

> "هل الـ layout ده innovative؟"

اسأل:

دي من أقوى الأسئلة اللي ممكن تستخدمها كـ Product Designer.

---

### 24. Framework عملي تستخدمه في شغلك

#### Pattern Consistency Audit

اختار عنصر أو behavior واحد:

##### ① Identify
إيه الـ pattern اللي المستخدم المفروض يتعلمه؟

مثلاً:

> Primary CTA = Bottom Right

##### ② Inventory
اجمع كل الحالات.

> Screen A  
> Screen B  
> Screen C  
> Modal A  
> Mobile A...

##### ③ Compare
شوف:

- Position
- Label
- Appearance
- Behavior
- Terminology
- Interaction

##### ④ Standardize
حدد:

> **One concept → One pattern**

##### ⑤ Exceptions
لو في exception، اسأل:

> **Why?**

مش:

> "هل نقدر نعمل exception؟"

##### ⑥ Validate
اختبر:

> هل المستخدم بيتوقف؟  
> هل بيدور؟  
> هل بيقرأ زيادة؟  
> هل بيعمل wrong action؟

---

### 25. قاعدة ذهبية من الفصل

ممكن تحتفظ بالجملة دي:

**الـ Consistency مش إن كل الشاشات تبقى شبه بعض.  
الـ Consistency إن المنتج يتصرف وكأنه نفس المنتج في كل مرة.**

وده فرق كبير جدًا.

---

### الخلاصة

الفصل ده في رأيي بيكمل سلسلة مهمة جدًا:

**Chapter 13**  
> خلّي المستخدم يعرف إيه اللي clickable.

↓

**Chapter 14**  
> المستخدم بيتعلم patterns وبيحولها لـ schemas.

↓

**Chapter 15**  
> كل interpretation إضافي بيستهلك cognitive capacity.

↓

**Chapter 16**  
> **فلو المستخدم اتعلم pattern، ما تكسرهوش بدون سبب قوي.**

وأهم Mental Model للفصل:

> **Users don't just interact with your interface. They build predictions about it.**

وكمصمم Product Design، هدفك مش إن المستخدم يفكر:

> "Wow، الـ UI ده innovative."

في معظم الـ everyday interactions، الهدف الأفضل هو:

> **"I knew exactly what would happen."**

وده غالبًا هو شكل الـ **effortless UX** الحقيقي.

## العلماء والتجارب ودراسات الحالة
| الاسم | السنة | التجربة / الإسهام |
| --- | --- | --- |
| Charles Berger & Richard Calabrese | 1975 | Uncertainty Reduction Theory: عدم اليقين بيبطّأ التفاعل |
| Andy Clark | — | Predictive Processing: المخ آلة توقع |
| John D. Lee & Katrina See | 2004 | الثقة في الأنظمة الآلية بتعتمد على إنها متوقعة |

## مثال / دراسة حالة
Windows Vista (2007): خاصية User Account Control كانت بتطلع تحذيرات كتير ومش متوقعة، فالناس اتعلمت تضغط «Allow» من غير ما تقرا، والتحذيرات فقدت معناها.

## أهم المصطلحات
| المصطلح | المعنى |
| --- | --- |
| **Predictive Processing** | المعالجة التنبؤية — المخ بيتوقع اللي هيحصل بناءً على الخبرات السابقة. |
| **Prediction** | التوقع — توقع المستخدم لمكان عنصر أو نتيجة إجراء. |
| **Pattern** | نمط — طريقة متكررة في عرض العناصر أو التفاعل معها. |
| **Consistency** | الاتساق — استخدام نفس القواعد والأنماط في أجزاء المنتج المختلفة. |
| **Inconsistency** | عدم الاتساق — تغيير الأنماط أو المصطلحات بدون مبرر واضح. |
| **Uncertainty** | عدم اليقين — عدم معرفة المستخدم ما الذي سيحدث أو أين يجد الإجراء. |
| **Trust** | الثقة — مدى اعتماد المستخدم على أن المنتج سيتصرف كما يتوقع. |
| **Appropriate Trust** | الثقة المناسبة — ثقة تتناسب مع قدرة النظام وسلوكه الحقيقي. |
| **Cognitive Effort** | الجهد الذهني — المجهود الذي يبذله المستخدم لفهم الواجهة واتخاذ القرار. |
| **Friction** | الاحتكاك — أي شيء يجعل التفاعل أبطأ أو أصعب. |
| **Recalibrate** | يعيد ضبط توقعاته — تعديل المستخدم لتوقعاته بعد اكتشاف تغيير في النمط. |
| **Primary Action** | الإجراء الأساسي — أهم إجراء مطلوب من المستخدم في الشاشة. |
| **Terminology** | المصطلحات — الكلمات التي نستخدمها لوصف مفاهيم المنتج ووظائفه. |
| **Design Pattern** | نمط تصميمي — حل متكرر لمشكلة تصميمية، مثل مكان زر الحفظ. |
| **Mental Model** | النموذج الذهني — تصور المستخدم لطريقة عمل المنتج. |
| **Familiarity** | الألفة — اعتياد المستخدم على شكل أو سلوك معين. |

## ملخص سريع للمراجعة
- المخ مش بس بيستقبل، هو بيتوقع: بيبني توقع ويقارنه باللي بيحصل.
- الـ Pattern الثابت بيخلّي الـ UI أسرع لأن التوقعات بتطلع صح.
- لما النمط يتكسر، المستخدم بيعمل Recalibration: بيقف ويفكر ويتأكد.
- Semantic Consistency: نفس الكلمة لازم تعني نفس الحاجة (Save ≠ Publish).
- الـ Inconsistency بتقلل الثقة وبتزود الـ Cognitive Load، والمصممين بيفوّتوا عدم الاتساق في شغلهم هما.

## طبّقها في شغلك
- [ ] اعمل Consistency Audit للكلمات والأزرار والأماكن.
- [ ] استخدم Design System عشان القرارات المتكررة تبقى ثابتة.

## الخلاصة
> **هل أنا بحسّن التجربة، ولا بخلّي المستخدم يتعلم من جديد نمط كان فاهمه؟**

---
[→ الفصل اللي فات](15-your-ui-is-exhausting.md) · [الفهرس](../README.md) · [الفصل الجاي ←](17-nobody-remembers-your-ui.md)

</div>
