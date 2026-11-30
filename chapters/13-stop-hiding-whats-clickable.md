<div dir="rtl">

# الفصل 13: بطّل تخبّي اللي بيتضغط عليه
**Stop Hiding What's Clickable** · الجزء التاني: الواجهة وعقل المستخدم (Minding the Design)

![Stop Hiding What's Clickable](https://productdesignpsychology.com/assets/images/chapter-13.png)
*الصورة من كتاب [Product Design Psychology](https://productdesignpsychology.com/13-stop-hiding-whats-clickable/) لـ Wouter de Bres*

## الفكرة في جملة
> الـ Affordances بتخلّي الفعل ممكن، لكن الـ Signifiers هي اللي بتوري المستخدم الفعل فين. لما تشيل الإشارات المرئية اللي بتقول «اضغط هنا»، سهولة الاستخدام بتقع بسرعة مهما التصميم كان نضيف.

**في الفصل ده:** [الشرح الكامل](#الشرح-الكامل) · [المصطلحات](#أهم-المصطلحات) · [ملخص سريع](#ملخص-سريع-للمراجعة)

## الشرح الكامل

**بطل تخبّي العناصر القابلة للضغط: ليه الـ Buttons لازم تبان Buttons؟**

الفصل ده من أهم الفصول العملية جدًا لأي **Product Designer**؛ لأنه بيتكلم عن مشكلة بنقابلها كثير، خصوصًا مع الـ **Minimal / Flat Design**:

> **ممكن تعمل Interface شكلها جميل جدًا ونظيف جدًا، لكن المستخدم مش عارف يضغط فين.**

والفكرة الأساسية للفصل:

> **الـ Action ممكن يكون موجود، لكن لو المستخدم مش قادر يكتشفه، فبالنسبة له الـ Action غير موجود.**

---

### 1. المشكلة بدأت مع الـ Flat Design

حوالي 2013، حصل تحول كبير في الـ UI Design.

بدأنا نشيل:

- Shadows
- Borders
- Gradients
- Textures
- Depth
- Raised buttons
- Visual separation

والهدف كان:

> **Clean + Simple + Modern**

وده في حد ذاته مش غلط.

المشكلة حصلت لما أصبح:

> **Minimalism = إزالة كل الـ visual cues**

يعني بدل:

```text
┌─────────────────────┐
│                     │
│    Create Account   │
│                     │
└─────────────────────┘
```

بقى:

```text
Create Account
```

نفس الـ Action موجود.

لكن السؤال:

> **هل المستخدم يعرف إن "Create Account" حاجة قابلة للضغط؟**

هنا ندخل على المفهوم الأساسي للفصل.

---

### 2. Affordance vs Signifier

دي أهم نقطة في الفصل كله.

فيه مفهومين لازم تفرق بينهم:

#### Affordance — الإمكانية الفعلية للفعل

الـ **Affordance (إمكانية الفعل)** هي العلاقة بين الشيء والمستخدم التي تجعل فعلًا معينًا ممكنًا.

مثلاً:

##### كرسي

الكرسي:

> **Affords sitting**

يعني يسمح لك بالجلوس.

##### Door handle

مقبض الباب:

> **Affords pulling**

يسمح بالسحب.

---

لكن الـ Affordance ممكن تكون موجودة **حتى لو المستخدم مش شايفها**.

---

### 3. Signifier — الإشارة التي تخبر المستخدم ماذا يفعل

هنا يأتي:

#### Signifier — مُؤشّر / علامة دالّة

وهو الـ **Visual Cue** الذي يخبر المستخدم:

> "هنا ممكن تعمل Action."

مثلاً Button:

```text
┌──────────────────┐
│   Add to Cart     │
└──────────────────┘
```

الـ:

- Border
- Fill
- Contrast
- Shape
- Shadow
- Cursor change
- Position

كلها ممكن تساعد في جعل العنصر يبدو **Clickable**.

---

### 4. الفرق ببساطة جدًا

احفظ الجملة دي:

> **Affordance = What can be done.**  
> **Signifier = How the user knows it can be done.**

بالعربي:

> **الـ Affordance تقول: الفعل ممكن.**  
> **الـ Signifier يقول: اعرف إن الفعل ممكن من هنا.**

---

### 5. مثال الباب 🚪

تخيل بابًا:

##### الحالة الأولى

عنده مقبض واضح:

```text
     🚪
      ●
```

أنت غالبًا تفهم:

> "أمسك هنا واسحب."

الـ Handle هو **Signifier** واضح.

---

##### الحالة الثانية

باب Push وعليه لوح مسطح:

```text
     🚪
    ┃   ┃
    ┃ █ ┃
    ┃   ┃
```

الناس ممكن تدور على المقبض رغم إن الباب **Affords pushing**.

إذن:

**Action موجود.**

لكن:

**Signifier ضعيف.**

---

### 6. وده بالضبط اللي بيحصل في الـ UI

تخيل:

```text
Profile
Settings
Help
```

كلهم مكتوبين بنفس الشكل.

لكن:

```text
Settings
```

هو Link.

المستخدم يسأل:

> "هو Settings ده Clickable ولا مجرد عنوان؟"

هنا المشكلة مش في الـ Functionality.

المشكلة في:

### Discoverability — قابلية اكتشاف الفعل

---

### 7. مثال مشهور: iOS 7

الفصل بيستخدم **iOS 7** كمثال مهم.

Apple عملت تحول كبير ناحية **Flat Design**.

فتم تقليل الكثير من الإشارات البصرية التي كانت موجودة في الواجهات القديمة:

- Shadows
- Depth
- Borders
- Raised surfaces

والنتيجة؟

بعض المستخدمين أصبح عندهم صعوبة في معرفة:

> إيه Button؟  
> إيه Text؟  
> إيه Link؟  
> إيه مجرد Label؟

لاحظ النقطة المهمة:

**الـ Buttons نفسها ما بطلتش تشتغل.**

يعني:

```text
Tap → Action
```

لسه موجود.

لكن المشكلة:

```text
User → "أضغط فين؟"
```

---

### 8. ودي غلطة شائعة جدًا في الـ Minimal Design

أحيانًا المصمم يقول:

> "أنا مش عايز أستخدم Border، الشكل هيبقى أقل Clean."

أو:

> "مش محتاج Button Background."

أو:

> "المستخدمين عارفين إن ده Clickable."

وهنا لازم تسأل:

> **هل المستخدم فعلًا عارف؟ أم أنا عارف لأنه أنا اللي صممت الشاشة؟**

وده يربط مباشرة بـ:

أنت عارف إن:

```text
"View Details"
```

Clickable.

لأنك أنت اللي عملته.

لكن المستخدم لأول مرة يشوفه قد يراه:

> مجرد Text.

---

### 9. الـ Visual Cues هي لغة

الفصل بيقول بشكل ضمني إن المستخدمين بيتعلموا **Visual Language**.

مثلاً مع الوقت اتعلمنا:

##### Button

```text
┌───────────────┐
│     Save      │
└───────────────┘
```

##### Link

```text
View details
────────────
```

##### Checkbox

```text
☐ Remember me
```

##### Radio

```text
◉ Monthly
○ Yearly
```

##### Dropdown

```text
Egypt          ▼
```

دي كلها **Signifiers**.

ولما تبدأ تشيلها كلها، أنت بتغير اللغة البصرية التي اعتاد المستخدم فهمها.

---

### 10. مش لازم ترجع للـ Skeuomorphism

ودي نقطة مهمة.

الفصل **مش بيقول**:

> "ارجع لكل الـ Shadows والـ Gradients."

ولا:

> "كل Button لازم يبقى 3D."

لأ.

ممكن تعمل Interface حديثة جدًا وMinimal، وفي نفس الوقت واضحة.

مثلاً:

```text
┌─────────────────────────────┐
│                             │
│       Create Account        │
│                             │
└─────────────────────────────┘
```

أو حتى:

```text
Create Account →
```

لو الـ Contrast والـ Position والـ Typography والـ Context واضحين.

الموضوع مش:

> **"استخدم Border."**

الموضوع:

> **"استخدم أي Signifier مناسب يجعل الـ Action قابلًا للاكتشاف."**

---

### 11. أنواع الـ Signifiers في الـ UI

ممكن يكون الـ Signifier:

##### ① Shape

```text
[ Save ]
```

شكل Button.

---

##### ② Contrast

```text
[ Continue ]
```

Button واضح مقابل باقي الـ UI.

---

##### ③ Underline

```text
Forgot password?
────────────────
```

إشارة قوية إلى أنه Link.

---

##### ④ Icon

```text
⌄
```

تشير إلى Dropdown.

---

##### ⑤ Cursor / Interaction State

على Desktop:

```text
Pointer
```

ممكن يؤكد أن العنصر Interactive.

---

##### ⑥ Hover State

```text
Default
↓
Hover
↓
Pressed
```

كل State يعطي Feedback عن التفاعل.

---

##### ⑦ Position

مثلاً:

```text
Search
   🔍
```

المكان نفسه قد يساعد في فهم الوظيفة.

---

### 12. Silent Usability Walk

دي من أفضل الأدوات اللي الفصل اقترحها.

اسمها:

### Silent Usability Walk

يعني:

> **اختبار صامت لقابلية الاستخدام.**

تحط التصميم قدام شخص:

- ماصممش المنتج.
- مايعرفش الـ Flow.
- وما تشرحلوش حاجة.

وبعدين:

### ما تتكلمش.

---

#### راقب فقط.

لو المستخدم:

##### وقف

→ ممكن يكون عندك Missing Signifier.

##### ضغط على حاجة غلط

→ عندك False Signifier.

##### حرّك الماوس ووقف

→ مش متأكد إن العنصر Interactive.

##### سألك:

> "أضغط هنا؟"

→ التصميم لم يوضح الـ Action بنفسه.

---

### 13. ليه ممنوع تساعده أثناء الاختبار؟

لأن المصمم غالبًا يعمل حاجة خطيرة بدون ما يحس:

> "آه، اضغط هنا."

أو:

> "الزر فوق."

أو:

> "Scroll شوية."

أنت هنا **أنقذت التصميم**.

لكن في المنتج الحقيقي:

> **مش هتكون واقف جنب كل مستخدم.**

لذلك في اختبار الـ Usability:

> **لو احتجت تشرح، سجّل إن التصميم احتاج شرحًا.**

---

### 14. False Signifier — إشارة مضللة

دي مهمة جدًا.

مش بس المشكلة إن المستخدم **مش لاقي Button**.

ممكن المشكلة العكس:

> حاجة شكلها Clickable لكنها مش Clickable.

مثلاً:

```text
Popular Products
```

مع تصميم Card فيه:

- Border
- Shadow
- Hover
- Arrow

لكن الـ Card نفسه مش clickable.

المستخدم هيضغط عليه.

ليه؟

لأنك أعطيته **False Signifier**.

يعني:

> التصميم وعده بتفاعل غير موجود.

---

### 15. Clean ≠ Usable

دي تقريبًا أهم جملة في الفصل.

ممكن تعمل:

```text
Beautiful
Minimal
Modern
Clean
Elegant
```

لكن:

```text
❌ Users don't know what to click
```

يبقى التصميم فشل في وظيفة أساسية.

عشان كده:

> **Visual Simplicity ≠ Interaction Simplicity**

يعني:

> **بساطة الشكل لا تعني بساطة الاستخدام.**

---

### 16. مثال من تصميم E-commerce

تخيل Product Card:

##### Design A

```text
┌──────────────────────┐
│       Product        │
│                      │
│       500 SAR        │
│                      │
│      Add to cart     │
└──────────────────────┘
```

لو:

**Add to cart**

مجرد Text بنفس لون باقي النصوص، المستخدم ممكن لا يكتشفه.

---

##### Design B

```text
┌──────────────────────┐
│       Product        │
│                      │
│       500 SAR        │
│                      │
│  [   Add to cart   ] │
└──────────────────────┘
```

الـ Action هنا أوضح.

---

##### Design C

حتى لو Minimal:

```text
500 SAR

Add to cart  →
```

ممكن يكون ممتاز، طالما الـ **Signifiers** كافية.

---

### 17. مثال مهم في الـ Mobile

على Mobile، المشكلة أكبر أحيانًا لأن:

> **No hover**

أنت لا تستطيع الاعتماد على Hover State مثل Desktop.

لذلك تحتاج إلى Signifiers أخرى:

- Shape
- Contrast
- Icon
- Position
- Familiar patterns
- Touch feedback
- Clear states

مثلاً:

```text
        ⋮
```

هل هي:

> Menu؟

غالبًا المستخدم يفهمها بسبب **Familiar Signifier**.

---

### 18. اربط الفصل بـ Chapter 11

دي علاقة جميلة جدًا.

**Pass the Vibe Check First**

كان بيتكلم عن:

> المستخدم يحكم بصريًا بسرعة.

يقول:

> المستخدم لا يكتفي بالحكم على الشكل؛ هو يحتاج أن **يفهم ماذا يمكنه أن يفعل**.

يعني:

**Chapter 11 → "Does this look trustworthy and understandable?"**

**Chapter 13 → "Can I see what I can interact with?"**

---

### 19. اربطه أيضًا بـ Chapter 4

Chapter 4:

> **Your Mind Lies to You**

المشكلة:

أنت كمصمم أصبحت معتادًا على الـ Interface.

فتشوف:

```text
Create
```

وتعرف فورًا أنه Button.

لكن المستخدم الجديد قد يرى:

> Text.

لذلك:

> **Your familiarity can hide missing signifiers.**

---

### 20. اربطه بـ Chapter 5

Chapter 5 كان:

> **Taste Isn't Talent**

ممكن المصمم يقول:

> "الشكل ده أنظف."

لكن السؤال:

> هل هو أنظف فعلًا للمستخدم؟

ولا:

> **أنت فقط أصبحت تحب الـ Minimal Style؟**

لأنك تعرضت له آلاف المرات.

---

### 21. اربطه بـ Chapter 12

وهنا العلاقة المباشرة جدًا:

**Default Effect**

> أنت توجه المستخدم قبل ما يختار.

**Signifiers**

> أنت تساعد المستخدم يعرف **أين وكيف يختار**.

يعني:

**Chapter 12 = Direction of Choice**

**Chapter 13 = Discoverability of Action**

---

### 22. Framework عملي جدًا قبل تسليم أي UI

اعمل لنفسك **Clickable Audit**:

##### 1. What is clickable?

حدد كل العناصر الـ Interactive.

---

##### 2. Can I tell visually?

هل أقدر أعرف إنها Interactive بدون ما أجرب؟

---

##### 3. Is there a signifier?

هل فيه:

- Shape؟
- Contrast؟
- Underline؟
- Icon؟
- Position؟
- Familiar pattern؟

---

##### 4. Is anything falsely clickable?

هل فيه عنصر شكله Interactive لكنه مش Interactive؟

---

##### 5. Silent Test

اعرض التصميم على شخص.

ولا تشرح.

وشوف:

> **Where do they hesitate?**

---

### 23. أهم Mental Model في الفصل

احفظ الجملة دي:

> **The action can exist without the signifier, but the user may never discover it.**

بالعربي:

> **الـ Action ممكن يكون موجود فعلًا، لكن من غير الـ Signifier المستخدم ممكن ما يكتشفوش أصلًا.**

---

### 24. الخلاصة

الفصل لا يحارب الـ **Flat Design**.

هو يحارب فكرة أخطر:

> **"كلما أزلت العناصر البصرية، أصبح التصميم أفضل."**

لأ.

أحيانًا إزالة عنصر بصري = إزالة **معلومة مهمة**.

فالـ Border مش مجرد Border.

والـ Shadow مش مجرد Decoration.

والـ Underline مش مجرد Style.

والـ Button Fill مش مجرد لون.

كل واحد منهم ممكن يكون:

> **Signifier — إشارة تخبر المستخدم بما يمكن فعله.**

وأقوى جملة تختم بيها الفصل:

### **Don't hide the interaction to make the interface look clean.**

##### بالعربي:

> **ما تخبيش التفاعل عشان تخلي الـ Interface أنضف.**

لأن:

> **واجهة جميلة جدًا لكن المستخدم مش عارف يستخدمها، هي في النهاية مجرد باب مقفول بتشطيب جميل.**

## العلماء والتجارب ودراسات الحالة
| الاسم | السنة | التجربة / الإسهام |
| --- | --- | --- |
| James Gibson | 1979 | قدّم مفهوم Affordances في كتاب The Ecological Approach to Visual Perception |
| Don Norman | 1988 / 2013 | دخّل الـ Affordances للتصميم في The Psychology of Everyday Things، وبعدين ركّز على مصطلح Signifiers |
| Nielsen Norman Group | — | أبحاث على Flat Design وضعف الإشارات المرئية |

## مثال / دراسة حالة
Flat Design: لما الصناعة اتجهت للتصميم المسطّح، أبحاث Nielsen Norman Group لقت إن المستخدمين بياخدوا وقت أطول ويتلخبطوا أكتر مع العناصر اللي إشاراتها ضعيفة.

## أهم المصطلحات
| المصطلح | المعنى |
| --- | --- |
| **Affordance** | قابلية الفعل / ما يتيحه العنصر — ما يمكن للمستخدم فعله باستخدام الشيء |
| **Signifier** | مُؤشّر / إشارة دالّة — إشارة مرئية تخبر المستخدم بما يمكن فعله |
| **Visual Cue** | إشارة بصرية — علامة تساعد المستخدم على فهم التفاعل |
| **Interactive Element** | عنصر تفاعلي — عنصر يمكن الضغط عليه أو التفاعل معه |
| **Clickable** | قابل للنقر — عنصر يمكن الضغط عليه |
| **Tappable** | قابل للمس/النقر — عنصر يمكن الضغط عليه على Touchscreen |
| **Flat Design** | التصميم المسطح — أسلوب بصري يقلل العمق والظلال والزخارف |
| **Visual Signal** | إشارة بصرية — معلومة بصرية تشير إلى وظيفة العنصر |
| **Usability** | قابلية الاستخدام — مدى سهولة استخدام المنتج |
| **Visual Hierarchy** | التسلسل الهرمي البصري — ترتيب العناصر حسب أهميتها |
| **Contrast** | التباين — الفرق البصري الذي يساعد على تمييز العناصر |
| **Contour** | المحيط/الحدود — الشكل الخارجي الذي يميز العنصر |
| **Highlight** | إبراز — جعل العنصر أكثر وضوحًا أو أهمية |
| **Emphasis** | التأكيد البصري — إعطاء عنصر أولوية بصرية |
| **Texture** | الملمس البصري — مظهر يوحي بالسطح أو العمق |
| **Depth Cue** | إشارة العمق — شيء يوحي أن العنصر مرتفع أو قابل للضغط |

## ملخص سريع للمراجعة
- Affordance = الإمكانية الفعلية للفعل (الكرسي بيتقعد عليه، الزرار بيتضغط).
- Signifier = الإشارة اللي بتقول للمستخدم يعمل إيه وفين (شكل الزرار، الظل، اللون، السهم).
- الـ Flat Design (حوالي 2013) شال إشارات كتير باسم النظافة، والمستخدمين بقوا مش عارفين إيه اللي بيتضغط.
- المستخدم مش هيستكشف واجهتك؛ لو مش واضح إن الحاجة تفاعلية، مش هيلمسها.
- Clean UI is not the goal. Clear UI is.

## طبّقها في شغلك
- [ ] اعمل Silent Click Test: اسأل الناس «هتضغط فين؟» من غير ما تشرح.
- [ ] اتأكد إن كل عنصر تفاعلي ليه إشارة واضحة وثابتة.

## الخلاصة
> **لو المستخدم محتاج يخمّن، التصميم مش واضح.**

---
[→ الفصل اللي فات](12-your-design-is-rigged.md) · [الفهرس](../README.md) · [الفصل الجاي ←](14-intuitive-design-is-a-lie.md)

</div>
