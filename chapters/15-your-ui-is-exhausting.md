<div dir="rtl">

# الفصل 15: الـ UI بتاعك مُرهِق
**Your UI Is Exhausting** · الجزء التاني: الواجهة وعقل المستخدم (Minding the Design)

![Your UI Is Exhausting](https://productdesignpsychology.com/assets/images/chapter-15.png)
*الصورة من كتاب [Product Design Psychology](https://productdesignpsychology.com/15-your-ui-is-exhausting/) لـ Wouter de Bres*

## الفكرة في جملة
> الحِمل المعرفي (Cognitive Load) بيتراكم أسرع من ما الفرق متوقعة. كل Label زيادة، وكل قرار، وكل خطوة مش ضرورية بتاخد من الـ Working Memory، وفي لحظة المستخدم بيسيب المنتج لأنه حاسه مجهود كبير.

**في الفصل ده:** [الشرح الكامل](#الشرح-الكامل) · [المصطلحات](#أهم-المصطلحات) · [ملخص سريع](#ملخص-سريع-للمراجعة)

## الشرح الكامل

**ليه كل حاجة زيادة على الشاشة بتكلّف المستخدم حاجة؟**

الفصل ده مهم جدًا لأنه بيصحح مفهوم شائع:

> **المشكلة مش لازم تكون إن الـ UI صعب أو Broken.**

ممكن الـ UI يكون شغال 100%، وكل الـ Buttons واضحة، وكل الـ Features موجودة، ومع ذلك المستخدم يخرج منه وهو **مُرهَق**.

وده هو **Cognitive Load (الحمل المعرفي)**.

---

### 1. الفكرة الأساسية

تخيل إن المستخدم داخل يعمل مهمة بسيطة:

> "أريد أضيف منتج."

أنت ممكن تعمل له:

```text
Product Name
Description
Category
Subcategory
SKU
Brand
Tags
SEO Title
SEO Description
Images
Inventory
Pricing
Discount
Shipping
Tax
Visibility
...
```

ولا يوجد شيء "مكسور".

لكن المستخدم بدأ يفكر:

> "أبدأ منين؟"

> "إيه المطلوب دلوقتي؟"

> "هل لازم أملأ كل ده؟"

> "إيه الفرق بين Category و Collection؟"

> "لو سبت ده فاضي هيحصل إيه؟"

كل سؤال من دول صغير.

لكن مجموعهم:

### Cognitive Load

---

### 2. العقل عنده Capacity محدودة

الفصل يبدأ بتصحيح فكرة مشهورة جدًا:

#### "The Magic Number 7"

زمان كان المصممون يكرروا:

> الإنسان يستطيع الاحتفاظ بـ 7 ± 2 عناصر في الذاكرة.

وده مرتبط بأبحاث **George Miller**.

لكن أبحاث لاحقة، ومنها أعمال **Nelson Cowan**، أشارت إلى أن القدرة الفعلية في كثير من الظروف أقرب إلى:

> **حوالي 4 chunks**

يعني تقريبًا 4 وحدات معلومات في الـ Working Memory في اللحظة نفسها.

والأهم من الرقم نفسه:

> **Working Memory محدودة.**

فما ينفعش تتعامل معها كأنها مساحة لا نهائية.

---

### 3. والأهم: المهمة نفسها تستهلك جزءًا من الـ Budget

ودي نقطة ممتازة جدًا في الفصل.

افترض إن المستخدم يريد:

> حساب تكلفة الشحن.

دي المهمة نفسها تحتاج تفكير:

```text
Weight
+
Destination
+
Shipping method
=
Cost
```

إذن جزء من الـ Cognitive Capacity مستخدم أصلًا في **Intrinsic Task Complexity**.

لو أنت فوق ده عملت Interface مربكة:

```text
Which region?
Choose zone
Select service
What's zone code?
Why is this disabled?
Do I need insurance?
What's "priority routing"?
```

أنت أضفت حملًا فوق الحمل الأصلي.

---

### 4. Sweller وتقسيم Cognitive Load

هنا ندخل على **John Sweller** و **Cognitive Load Theory**.

بشكل مبسط، عندنا 3 أنواع مهمة:

##### ① Intrinsic Load
**الحمل الناتج عن طبيعة المهمة نفسها.**

مثلاً:

> حساب الضرائب.

الموضوع بطبيعته معقد.

---

##### ② Germane Load
**الجهد الذي يساعد المستخدم على التعلم وبناء فهم.**

مثلاً:

أنت تشرح للمستخدم لماذا يحتاج هذه المعلومة.

ده جهد له قيمة.

---

##### ③ Extraneous Load
**الحمل الزائد الذي يسببه التصميم نفسه بدون فائدة.**

وده هو العدو الأساسي للفصل.

مثلاً:

- Label غامض.
- Navigation معقد.
- ترتيب سيئ.
- معلومات غير ضرورية الآن.
- خطوة موجودة بدون داعي.
- مصطلحات داخلية للشركة.
- خيارات كثيرة بلا داعٍ.

---

### 5. أهم تمييز في الفصل

احفظها كده:

> **Some difficulty belongs to the task.**

لكن:

> **Some difficulty belongs to the interface.**

أنت كمصمم مش مطلوب منك دائمًا تخلي المهمة نفسها سهلة.

لكن مطلوب منك:

### ما تزودش عليها صعوبة من عندك.

---

### 6. مثال Tax / TurboTax

الفصل يستخدم **TurboTax** كمثال ممتاز.

مشكلة الضرائب نفسها:

> Complex.

الـ Product Designer لا يستطيع تغيير قوانين الضرائب.

لكن يستطيع تقليل:

> **Extraneous Load**

بدل ما تعرض للمستخدم:

```text
Tax category
Tax classification
Deduction eligibility
Adjusted gross income
Depreciation
...
```

ممكن تسأله سؤالًا واحدًا في كل مرة بلغة يفهمها.

مثلاً:

```text
Did you own a home this year?

○ Yes
○ No
```

ثم بناءً على إجابته:

```text
Tell us about your mortgage.
```

---

### 7. وهنا نفهم قيمة "One Question at a Time"

مش معناها إن:

> **One question per screen = دائمًا أفضل.**

لأ.

لكن عندما تكون المهمة معقدة، تقسيمها يمكن أن يقلل كمية المعلومات التي يجب على المستخدم معالجتها في نفس اللحظة.

بدل:

```text
20 questions
+
10 explanations
+
5 choices
```

مرة واحدة.

تعمل:

```text
Question 1
↓
Answer
↓
Question 2
↓
Answer
↓
Question 3
```

فتصبح الـ **Cognitive Task** أكثر قابلية للإدارة.

---

### 8. UI ممكن تكون Exhausting حتى لو فيها 3 Buttons فقط

ودي نقطة مهمة جدًا.

ممكن Screen فيها:

```text
[ Save ]

[ Cancel ]

[ Delete ]
```

وتكون مرهقة.

ليه؟

لو الـ Labels غامضة.

مثلاً:

```text
[ Process ]

[ Continue ]

[ Confirm ]
```

المستخدم يبدأ يسأل:

> Process إيه؟

> Continue لإيه؟

> Confirm على إيه؟

إذن:

### عدد العناصر ≠ Cognitive Load بالكامل.

المشكلة أيضًا في:

- Uncertainty
- Interpretation
- Memory
- Dependencies
- Ambiguity

---

### 9. كل "علامة استفهام" بتكلف المستخدم

Steve Krug عنده فكرة مهمة جدًا هنا:

> **Every question mark adds to our cognitive workload.**

مش المقصود حرفيًا علامة `?`.

المقصود:

كل لحظة تقول فيها:

> "يعني إيه؟"

> "أعمل إيه؟"

> "هل ده مطلوب؟"

> "إيه اللي هيحصل لو ضغطت؟"

هي **Mental Cost**.

---

### 10. مثال بسيط جدًا

##### UI A

```text
Shipping method

○ Standard — 3–5 days
○ Express — 1–2 days

[Continue]
```

المستخدم يفهم بسرعة.

---

##### UI B

```text
Fulfillment Mode

○ Mode A
○ Mode B

[Proceed]
```

نفس عدد العناصر تقريبًا.

لكن B تحتاج:

> Interpretation.

إذن B عندها **Extraneous Cognitive Load** أعلى.

---

### 11. "المشكلة إن الـ Domain معقد"

دي حجة المصممين أحيانًا:

> "بس المنتج B2B."

> "Healthcare معقد."

> "Finance معقد."

> "الـ Operations معقدة."

صحيح.

لكن:

### Complexity of the domain ≠ Permission to create a complex UI.

لو الـ Domain معقد، ده سبب أكبر إنك تقلل **Extraneous Load**.

---

### 12. مثال من شغلك في SaaS

تخيل Admin Dashboard لإدارة متجر.

عند إنشاء Promotion، عندك:

```text
Promotion Type
Discount Type
Discount Value
Minimum Cart Value
Maximum Discount
Eligible Products
Excluded Products
Customer Segments
Usage Limit
Start Date
End Date
Stacking Rules
Channels
...
```

لو حطيت كل ده في Screen واحدة:

المستخدم ممكن يكون قادر يعمل المهمة.

لكن **Cognitive Load** عالي.

---

#### ممكن تعمل Progressive Disclosure

تبدأ بـ:

```text
Create Promotion

What do you want to offer?

○ Percentage discount
○ Fixed amount

[Continue]
```

بعد الاختيار:

```text
How much?

[ 20 ] %
```

ثم:

```text
Who can use it?

○ Everyone
○ Selected customers
```

ثم التفاصيل المتقدمة:

```text
Advanced settings
▾
```

---

### 13. Progressive Disclosure

دي من أهم أدوات الفصل.

#### Progressive Disclosure
##### الإفصاح التدريجي

معناه:

> **ما تعرضش كل شيء مرة واحدة. اعرض للمستخدم ما يحتاجه الآن، وخلي التفاصيل تظهر عندما تصبح مفيدة.**

مش:

> "نخبي Features."

لكن:

> **نرتب ظهور المعلومات حسب الحاجة.**

---

### 14. "What does the user need right now?"

ده السؤال الأساسي.

بدل:

> "إيه كل المعلومات اللي ممكن يحتاجها المستخدم؟"

اسأل:

### "إيه اللي يحتاجه الآن؟"

مثلاً:

في Checkout:

الآن يحتاج:

```text
Address
```

مش محتاج يشوف:

```text
Order analytics
Customer lifetime value
Marketing attribution
```

حتى لو المعلومات دي مفيدة في مكان آخر.

---

### 15. The Cost of Showing Something Too Early

دي فكرة قوية جدًا.

ممكن المعلومة تكون:

> **Useful**

لكن:

> **Not useful yet.**

وظهورها بدري يضر.

مثلاً:

أنت في onboarding.

بدل:

```text
Welcome!

Workspace
Permissions
Integrations
API Keys
Webhooks
Billing
SSO
Roles
Audit Logs
...
```

ابدأ:

```text
Welcome!

Let's set up your workspace.

[Create Workspace]
```

وبعدين تظهر التفاصيل وقت الحاجة.

---

### 16. "If you spend all the attention up front..."

الفصل يقول فكرة جميلة جدًا:

> لو صرفت كل انتباه المستخدم في البداية، بقية الـ Flow سيعمل بالـ scraps المتبقية.

يعني تخيل الـ Cognitive Budget:

```text
100% Attention
│
├── Navigation       - 15%
├── Understanding    - 20%
├── Labels           - 10%
├── Unnecessary info - 20%
├── Decisions        - 15%
│
└── Actual task      - 20%
```

المشكلة هنا إن المستخدم استخدم معظم طاقته في:

> **فهم الـ UI**

بدل:

> **إنجاز المهمة.**

---

### 17. وده فرق مهم جدًا

الـ User جاء عشان:

> **Do the job**

مش:

> **Understand your interface.**

مثلاً في Banking App:

المستخدم يريد:

> تحويل 5,000 جنيه.

مش عايز يقضي 3 دقائق يفهم:

> لماذا زر التحويل هنا؟

> الفرق بين Transfer وSend؟

> لماذا Beneficiary منفصل؟

> لماذا Confirmation في صفحة أخرى؟

كل ثانية تفسيرية إضافية هي تكلفة.

---

### 18. Cognitive Load Audit

الفصل يقترح تمرين ممتاز:

خذ أهم Screen في المنتج.

ثم اعمل **Load Audit**.

ما تعدش فقط:

> "كام Button؟"

عد كل شيء يحتاج المستخدم يحتفظ به أو يفسره.

---

#### عد:

##### Decisions

> كام قرار لازم يأخذه؟

##### Terms

> كام مصطلح لازم يفهمه؟

##### Steps

> كام خطوة؟

##### Dependencies

> كام معلومة لازم يفتكرها من خطوة سابقة؟

##### Interpretations

> كام مرة لازم يسأل نفسه "يعني إيه؟"

##### Uncertainty

> كام مرة مش عارف النتيجة هتكون إيه؟

---

### 19. ثم اسأل السؤال القاتل

لكل عنصر:

> **Does this help the user do the task?**

لو:

##### Yes

احتفظ به.

لو:

##### No

اسأل:

> **Can I remove it?**

لو لا:

> **Can I move it later?**

ودي نقطة مهمة جدًا.

---

### 20. مش لازم كل حاجة تتشال

بعض المعلومات مهمة.

لكن ممكن تكون:

> **Later**

بدل:

> **Now**

مثلاً:

```text
Basic settings
```

وبعدها:

```text
Advanced settings
▾
```

هنا أنت لم تحذف الـ Advanced Features.

أنت فقط قلت:

> "مش هخليها تستهلك انتباهك قبل ما تحتاجها."

---

### 21. Chapter 15 وعلاقته بـ Chapter 14

دي علاقة قوية جدًا.

**Intuitive Design**

المستخدم يعتمد على **Schemas**.

**Cognitive Load**

كل Pattern جديد يحتاج Processing.

إذن:

> لو أنت تستخدم Familiar Patterns، أنت تقلل الحمل المعرفي.

لكن لو عملت:

```text
New terminology
+
New navigation
+
New interaction
+
New icons
+
New flow
```

أنت تجبر المستخدم على التعلم في كل خطوة.

---

### 22. علاقته بـ Chapter 13

> المستخدم يحتاج Signifiers لمعرفة أين يتفاعل.

لكن لا تضع Signifiers ومعلومات وControls بشكل عشوائي.

لأن:

> **More information ≠ More clarity.**

لازم تكون الإشارات:

> **Relevant + Hierarchical + Timely**

---

### 23. علاقته بـ Chapter 12

Chapter 12:

> الـ Defaults توجه المستخدم.

Chapter 15:

> كل قرار إضافي يكلف Cognitive Load.

لذلك **Good Defaults** ممكن تقلل الحمل.

مثلاً:

بدل ما تسأل المستخدم:

```text
Language
Currency
Country
Timezone
Date format
Measurement
```

ممكن تستنتج بعضها أو تستخدم Defaults مناسبة.

لكن:

> لازم تكون Defaults في مصلحة المستخدم، كما تعلمنا في Chapter 12.

---

### 24. علاقته بـ Chapter 11

Chapter 11:

> المستخدم يأخذ First Impression بسرعة.

Chapter 15:

> لو أول Impression عنده هو:

> "ياااه، الشاشة دي مليانة."

فأنت خسرت جزءًا من الـ Cognitive Budget قبل أن يبدأ.

---

### 25. أهم فرق: Complexity vs Cognitive Load

مهم جدًا تحفظ الفرق.

##### Complex Task

المهمة نفسها صعبة.

مثلاً:

> إدارة Taxes.

##### Complex UI

الواجهة نفسها صعبة.

مثلاً:

> Labels غامضة + خطوات كثيرة + معلومات غير منظمة.

ممكن يكون عندك:

**Complex Task + Simple UI**

وده ممتاز.

لكن:

**Simple Task + Complex UI**

وده UX سيئ جدًا.

---

### 26. مثال ممتاز

##### Simple Task

> تغيير البريد الإلكتروني.

لكن UI:

```text
Account
↓
Profile
↓
Security
↓
Identity
↓
Personal Details
↓
Edit Contact Information
↓
Email
↓
Change
```

المهمة بسيطة.

لكن الـ Interface أضافت:

> **Extraneous Load**

---

##### Complex Task

> إعداد نظام صلاحيات لشركة.

لكن UI منظمة:

```text
Choose Role
↓
Select Permissions
↓
Review
↓
Save
```

المهمة معقدة.

لكن الـ Interface لا تزيد عليها تعقيدًا غير ضروري.

---

### 27. Framework سريع جدًا لك كمصمم

قبل تسليم Screen اسأل:

##### 1. What is the user's actual task?

إيه الـ Job الحقيقي؟

##### 2. What must they know now?

إيه المعلومات الضرورية **الآن**؟

##### 3. What must they decide now?

إيه القرارات الضرورية الآن؟

##### 4. What can wait?

إيه اللي ممكن يظهر بعدين؟

##### 5. What makes them stop and interpret?

فين هيقول:

> "يعني إيه؟"

##### 6. What can I remove?

إيه اللي مش ضروري؟

##### 7. What can I defer?

إيه اللي ممكن أأجله؟

---

### 28. Mental Model مهم جدًا

احفظ المعادلة:

> **User Attention = Limited Budget**

وكل حاجة على الشاشة بتسحب من الـ Budget:

**Text**  
**Choices**  
**Icons**  
**Decisions**  
**Steps**  
**Uncertainty**  
**Memory**

فالمصمم الشاطر مش بس بيسأل:

> "ماذا أضيف؟"

لكن يسأل:

### **"ماذا أستطيع أن أزيل؟"**

---

### 29. أهم فكرة في الفصل

مش كل User Drop-off سببه:

> "المستخدم مش عارف يعمل."

أحيانًا السبب:

> **"المستخدم عارف يعمل، لكنه مش عايز يبذل المجهود المطلوب."**

ودي نقطة مهمة جدًا.

يعني:

```text
Blocked User
↓
Can't continue
```

دي واضحة.

لكن:

```text
Tired User
↓
Can continue
↓
Doesn't want to
↓
Leaves
```

دي أصعب في الاكتشاف.

---

### 30. الخلاصة

الفصل ده في رأيي ممكن تلخصه في جملة:

> **Don't make the user pay cognitive tax for problems the interface created.**

بالعربي:

### **ما تخليش المستخدم يدفع Cognitive Tax بسبب مشاكل أنت اللي ضفتها في الـ UI.**

المهمة نفسها ممكن تكون:

> صعبة.

وده طبيعي.

لكن الـ Interface لازم تعمل العكس:

> **تشيل التعقيد غير الضروري بدل ما تزوده.**

وأفضل سؤال تسأله لنفسك وأنت بتصمم:

> **"هل المستخدم بيصرف طاقته على إنجاز المهمة، ولا بيصرفها على فهم الـ Interface؟"**

لو معظم الطاقة رايحة في فهم الـ Interface، فغالبًا عندك **Cognitive Load زائد**.

##### والـ Mental Model النهائي للفصل:

**Intrinsic Complexity**  
→ صعوبة المهمة نفسها، حاول تساعد فيها.

**Extraneous Complexity**  
→ صعوبة أضافها التصميم، **اقطعها أو أخّرها.**

**Progressive Disclosure**  
→ **"مش كل حاجة دلوقتي."**

## العلماء والتجارب ودراسات الحالة
| الاسم | السنة | التجربة / الإسهام |
| --- | --- | --- |
| George Miller | 1956 | «The Magical Number Seven»: حدود الذاكرة قصيرة المدى |
| Nelson Cowan | 2001 | الرقم الواقعي أقرب لـ 4 عناصر |
| John Sweller | 1988 | Cognitive Load Theory وتقسيم أنواع الحمل |
| Steve Krug | 2000 | كتاب Don't Make Me Think |

## مثال / دراسة حالة
TurboTax: الضرايب مهمة صعبة أصلاً (Intrinsic Load عالي). TurboTax نجح لأنه شال الشغل الزيادة: أسئلة بسيطة واحدة ورا التانية بدل استمارات حكومية مزحومة.

## أهم المصطلحات
| المصطلح | المعنى |
| --- | --- |
| **Cognitive Load** | الحمل المعرفي — مقدار الجهد العقلي المطلوب لفهم واستخدام الواجهة |
| **Working Memory** | الذاكرة العاملة — المساحة العقلية المحدودة التي يحتفظ فيها المستخدم بالمعلومات مؤقتًا |
| **Cognitive Capacity** | القدرة المعرفية — مقدار المعالجة الذهنية المتاحة للمستخدم |
| **Chunk** | وحدة/كتلة معلومات — مجموعة معلومات يعالجها العقل كوحدة واحدة |
| **Intrinsic Load** | الحمل الجوهري — الجهد الناتج عن صعوبة المهمة نفسها |
| **Germane Load** | الحمل البنّاء — جهد يساعد المستخدم على التعلم وبناء الفهم |
| **Extraneous Load** | الحمل الزائد/الدخيل — جهد تسببه الواجهة بدون فائدة حقيقية للمهمة |
| **Cognitive Tax** | الضريبة المعرفية — الجهد الإضافي الذي تفرضه الواجهة على المستخدم |
| **Uncertainty** | عدم اليقين — عدم معرفة المستخدم ما الذي يعنيه شيء أو ماذا سيحدث |
| **Interpretation** | التفسير — الجهد المطلوب لفهم معنى شيء في الواجهة |
| **Hierarchy** | التسلسل الهرمي — تنظيم المعلومات حسب الأهمية |
| **Clarity** | الوضوح — مدى سهولة فهم المحتوى أو الخطوة |
| **Jargon** | المصطلحات المتخصصة — كلمات داخلية/تقنية قد لا يفهمها المستخدم |
| **Decision** | قرار — اختيار يحتاجه المستخدم للمتابعة |
| **Dependency** | اعتماد/ترابط — شيء يعتمد على معلومة أو خطوة أخرى |
| **Progressive Disclosure** | الإفصاح التدريجي — إظهار المعلومات عند الحاجة بدل عرض كل شيء مرة واحدة |

## ملخص سريع للمراجعة
- العقل عنده Capacity محدودة: الـ Working Memory بتشيل عدد قليل جداً من العناصر في نفس الوقت.
- المهمة نفسها بتستهلك جزء من الميزانية، فأي حاجة زيادة من عندك بتاكل من الباقي.
- Intrinsic Load: صعوبة المهمة نفسها. Extraneous Load: صعوبة بييجي من التصميم. Germane Load: مجهود التعلم المفيد.
- شغلك إنك تقلل الـ Extraneous Load، ماتزوّدش صعوبة من عندك.
- الحمل مش بس في الاختيارات: الـ Jargon، الأخطاء، التنقل، والتذكّر كلهم حمل.

## طبّقها في شغلك
- [ ] اعمل Load Audit: عدّ القرارات والحقول والمصطلحات في كل شاشة.
- [ ] شيل، بسّط، رتّب، استخدم Defaults، و Progressive Disclosure.

## الخلاصة
> **اسأل: المستخدم بيفكر في إيه هنا كان المنتج المفروض يتعامل معاه بداله؟**

---
[→ الفصل اللي فات](14-intuitive-design-is-a-lie.md) · [الفهرس](../README.md) · [الفصل الجاي ←](16-stop-breaking-the-pattern.md)

</div>
