import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Sparkles } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import chatbotAvatar from "@/assets/chatbot-avatar.jpg";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// ---------------- QUICK QUESTIONS ----------------
const quickQuestions = [
  "What are early pregnancy symptoms?",
  "What diet should I follow during pregnancy?",
  "When will I feel baby movements?",
  "How much weight gain is normal?",
  "Is walking safe during pregnancy?",
  "Which scans are important?",
];

// ---------------- ADVANCED KNOWLEDGE BASE ----------------
const pregnancyKnowledge = {
  greeting: "Hello 🤍 I am your advanced PregAI assistant. I can guide you about pregnancy symptoms, baby growth, diet, exercise, weight gain, scans, delivery preparation, breastfeeding, mental health, complications, trimester care, baby development, medications, infections, and much more. Please ask your question in detail.",
  
  // SYMPTOMS & EARLY PREGNANCY
  symptoms: "Early pregnancy symptoms usually start between 4–6 weeks. Common symptoms include missed period, nausea (morning sickness), vomiting, fatigue, breast tenderness, mood swings, food cravings or aversions, frequent urination, mild abdominal cramps, bloating, headaches, light spotting (implantation bleeding), constipation, metallic taste in mouth, increased sense of smell, dizziness, and heartburn. Every pregnancy is different, so symptoms vary from person to person. Some women experience minimal symptoms while others have severe ones. If symptoms become severe like excessive vomiting (hyperemesis gravidarum), heavy bleeding, severe pain, or high fever, consult your doctor immediately.",
  
  earlyPregnancy: "In early pregnancy (first trimester), your body undergoes major hormonal changes. HCG hormone levels rise rapidly causing nausea. Progesterone slows digestion causing constipation and bloating. Your breasts prepare for milk production becoming tender and enlarged. Fatigue is common as your body works hard to support the growing baby. Take adequate rest, eat small frequent meals, stay hydrated, and avoid triggers that cause nausea. Prenatal vitamins with folic acid are crucial during this period.",
  
  miscarriageWarning: "Warning signs of possible miscarriage include heavy bleeding with clots, severe cramping, sudden loss of pregnancy symptoms, severe back pain, and tissue passing from vagina. If you experience any of these, contact your doctor immediately. Most miscarriages occur in first trimester and are often due to chromosomal abnormalities, not something you did wrong. Bed rest and medical care may help in some cases.",
  
  // DIET & NUTRITION
  diet: "During pregnancy, eat a balanced diet rich in iron (spinach, beans, lentils, red meat, fortified cereals), calcium (milk, yogurt, cheese, paneer, almonds, sesame seeds), protein (eggs, chicken, fish, pulses, tofu, nuts), fruits (oranges, bananas, apples, berries, pomegranate), vegetables (carrots, broccoli, sweet potato, tomatoes), and whole grains (brown rice, oats, whole wheat). Include omega-3 fatty acids from fish, walnuts, and flax seeds for baby's brain development. Drink at least 8–10 glasses of water daily. Avoid raw meat, raw eggs, raw fish/sushi, unpasteurized dairy, soft cheeses, deli meats, raw sprouts, unwashed fruits/vegetables, alcohol, smoking, and limit caffeine to 200mg per day. Eating small frequent meals (5-6 times a day) helps reduce nausea and maintains energy levels.",
  
  foodCravings: "Food cravings and aversions are completely normal during pregnancy due to hormonal changes. Common cravings include sweets, sour foods, pickles, ice cream, and spicy foods. It's okay to indulge occasionally but maintain a balanced diet. If you crave non-food items like chalk, dirt, or ice (condition called pica), inform your doctor as it may indicate nutritional deficiencies like iron deficiency anemia.",
  
  hydration: "Staying hydrated is extremely important during pregnancy. Water helps form amniotic fluid, produces extra blood volume, builds new tissue, carries nutrients, aids digestion, and flushes out toxins. Drink 8-12 glasses of water daily. You can also include coconut water, fresh fruit juices, buttermilk, and milk. Dehydration can cause headaches, dizziness, and contractions.",
  
  vitamins: "Essential vitamins during pregnancy: Folic Acid (400-800mcg daily) prevents neural tube defects, must be taken from pre-conception through first trimester. Iron (27mg daily) prevents anemia and supports increased blood volume. Calcium (1000mg daily) for baby's bone and teeth development. Vitamin D for calcium absorption. Vitamin B12 for brain development. DHA/Omega-3 for brain and eye development. Always take prenatal vitamins as prescribed by your doctor. Avoid vitamin A supplements in excess as they can be harmful.",
  
  // WEIGHT GAIN & BODY CHANGES
  weight: "Normal pregnancy weight gain depends on your pre-pregnancy Body Mass Index (BMI). Underweight women (BMI <18.5) should gain 12.5-18 kg. Normal weight women (BMI 18.5-24.9) should gain 11-16 kg. Overweight women (BMI 25-29.9) should gain 7-11.5 kg. Obese women (BMI ≥30) should gain 5-9 kg. Weight gain is minimal (1-2 kg) in first trimester, moderate (5-7 kg) in second trimester, and maximum (5-7 kg) in third trimester when baby grows rapidly. Most weight is from baby, placenta, amniotic fluid, increased blood volume, breast tissue, and fat stores for breastfeeding. Excessive weight gain increases risk of gestational diabetes, high blood pressure, and delivery complications. Inadequate weight gain may cause low birth weight baby.",
  
  bodyChanges: "During pregnancy, your body experiences numerous changes: skin darkening (linea nigra on abdomen, darkening of nipples), stretch marks on belly/breasts/thighs, varicose veins, swelling in feet and ankles, back pain, pelvic pain, breast enlargement, increased vaginal discharge, gum sensitivity and bleeding, stuffy nose, hair growth, skin changes (acne or glowing skin), and frequent urination. Most of these changes are normal and will improve after delivery. Use moisturizers for stretch marks, elevate legs for swelling, and maintain good posture for back pain.",
  
  // BABY MOVEMENT & DEVELOPMENT
  movement: "Baby movements (quickening) are usually felt between 16–25 weeks. First-time mothers typically feel movements around 20-25 weeks, while women who've been pregnant before may feel them as early as 16 weeks. Initially, movements feel like small flutters, bubbles, or butterflies in your stomach. As pregnancy progresses, movements become stronger, more frequent, and you may feel kicks, punches, rolls, and hiccups. By third trimester, you should monitor movements daily. A healthy baby typically has 10 movements in 2 hours. If you notice sudden decrease in movements, reduced activity, or no movements for several hours after 28 weeks, seek medical advice immediately as it could indicate fetal distress.",
  
  babyDevelopment: "Baby development by trimester: FIRST TRIMESTER (Weeks 1-12): Baby's heart starts beating by week 6. Major organs form. Baby grows from a tiny embryo to about 3 inches long. SECOND TRIMESTER (Weeks 13-26): Baby's sex can be determined. Baby starts hearing sounds. Bones harden. Baby practices breathing movements. Fingerprints form. Baby grows to about 14 inches. THIRD TRIMESTER (Weeks 27-40): Baby's brain develops rapidly. Baby gains most weight. Lungs mature. Baby turns head down for birth. Baby responds to light and sound. Full term is 37-40 weeks.",
  
  // EXERCISE & PHYSICAL ACTIVITY
  exercise: "Light to moderate exercises are safe and beneficial during pregnancy unless restricted by your doctor. Safe exercises include walking (30 minutes daily), prenatal yoga, swimming, stationary cycling, stretching, pelvic floor exercises (Kegels), and breathing exercises. Exercise improves blood circulation, reduces stress, helps control weight gain, reduces back pain, prevents gestational diabetes, improves sleep, prepares your body for delivery, and promotes faster postpartum recovery. Avoid high-impact activities, contact sports, activities with fall risk (skiing, horseback riding), hot yoga, scuba diving, exercises lying flat on back after first trimester, and heavy lifting. Stop immediately if you experience dizziness, chest pain, vaginal bleeding, or contractions. Stay hydrated and don't overheat.",
  
  pelvicFloor: "Pelvic floor exercises (Kegel exercises) strengthen the muscles that support bladder, uterus, and bowels. These exercises help prevent urinary incontinence during and after pregnancy, support growing baby's weight, and aid in faster recovery after delivery. To do Kegels: squeeze the muscles you use to stop urinating, hold for 5-10 seconds, release, and repeat 10-15 times, 3 times daily.",
  
  yoga: "Prenatal yoga is excellent for pregnancy. Benefits include improved flexibility, reduced back pain, better breathing, stress relief, preparation for labor, and connection with your baby. Safe poses include cat-cow stretch, child's pose, butterfly pose, and side-lying relaxation. Avoid poses lying on belly, deep twists, inversions, and hot yoga. Join prenatal yoga classes with certified instructors.",
  
  // SCANS & MEDICAL TESTS
  scans: "Important pregnancy scans and tests: DATING SCAN (6-9 weeks): Confirms pregnancy, checks heartbeat, estimates due date. NT SCAN (11-14 weeks): Nuchal Translucency scan screens for Down syndrome and heart defects. DOUBLE/TRIPLE MARKER TEST (11-14 weeks): Blood test for chromosomal abnormalities. ANOMALY SCAN (18-22 weeks): Detailed scan checking baby's organs, limbs, brain, heart, spine, and detecting major abnormalities. GLUCOSE TOLERANCE TEST (24-28 weeks): Screens for gestational diabetes. GROWTH SCANS (Third trimester): Monitors baby's growth, amniotic fluid levels, and placental position. Additional scans may be needed if complications arise. These scans ensure baby's healthy development and detect problems early.",
  
  ultrasound: "Ultrasound uses sound waves to create images of your baby. It's completely safe and painless. You'll see your baby's heartbeat, movements, and profile. 3D/4D ultrasounds give detailed images but aren't medically necessary. Most pregnancies need 2-3 ultrasounds but high-risk pregnancies may need more frequent monitoring.",
  
  bloodTests: "Routine blood tests during pregnancy check: blood group and Rh factor (to detect Rh incompatibility), hemoglobin levels (for anemia), blood sugar (for diabetes), thyroid function, hepatitis B, HIV, syphilis, rubella immunity, and other infections. These tests ensure maternal and fetal health.",
  
  // SLEEP & REST
  sleep: "Sleeping on the left side (SOS - Sleep On Side) is recommended during pregnancy as it improves blood flow to the baby, prevents pressure on liver, reduces swelling, and helps kidneys eliminate waste. Use pillows to support your back, belly, and between knees for comfort. Avoid sleeping flat on your back after second trimester as the weight of uterus can compress major blood vessels reducing blood flow to baby. Common sleep problems include frequent urination, heartburn, leg cramps, anxiety, and difficulty finding comfortable positions. Tips for better sleep: establish bedtime routine, avoid caffeine after noon, stay hydrated during day but reduce fluids before bed, use pregnancy pillows, keep room cool and dark, and practice relaxation techniques.",
  
  restImportance: "Adequate rest is crucial during pregnancy. Your body works hard to support the growing baby. Fatigue is common especially in first and third trimesters. Listen to your body, take short naps if needed, avoid overexertion, and ask for help with household chores. Proper rest reduces stress, prevents complications, and promotes healthy baby development.",
  
  // DELIVERY & LABOR
  delivery: "Signs of labor include regular contractions (becoming stronger and closer together), water breaking (rupture of membranes - can be a gush or slow leak), mucus plug discharge (thick pink or blood-tinged discharge), lower back pain, pelvic pressure, diarrhea, and nesting instinct. FALSE LABOR (Braxton Hicks contractions) is irregular, doesn't increase in intensity, and stops with movement or hydration. TRUE LABOR has regular contractions every 5-10 minutes, lasting 30-60 seconds, getting progressively stronger and closer. When contractions are regular and strong every 5 minutes, water breaks, or you have heavy bleeding/severe pain, go to hospital immediately. STAGES OF LABOR: Stage 1 (cervical dilation 0-10cm) - longest stage with early labor, active labor, and transition. Stage 2 (pushing and delivery) - pushing baby out. Stage 3 (placenta delivery) - delivering placenta.",
  
  normalDelivery: "Normal vaginal delivery (spontaneous vaginal delivery) is the natural childbirth process. Benefits include faster recovery, lower infection risk, beneficial bacteria transfer to baby, and early bonding. You can move around during early labor, try different positions, use breathing techniques, and request pain relief (epidural) if needed. Most women recover within 2-6 weeks.",
  
  cesarean: "Cesarean section (C-section) is surgical delivery through incision in abdomen and uterus. Indications include baby in breech position, placenta previa, fetal distress, multiple babies, previous C-section, cephalopelvic disproportion (baby too large for pelvis), and failed labor progression. Recovery takes 6-8 weeks. Incision care is important to prevent infection. You can still breastfeed after C-section.",
  
  painManagement: "Pain management options during labor: NATURAL METHODS - breathing exercises, massage, warm water bath, birthing ball, position changes, walking, and relaxation techniques. MEDICAL OPTIONS - Epidural (most common, numbs lower body), spinal block, pudendal block, IV pain medications, and nitrous oxide (laughing gas). Discuss options with your doctor beforehand.",
  
  // BREASTFEEDING
  breastfeeding: "Breastfeeding should start within one hour after delivery for best results. The first thick yellowish milk called colostrum is extremely nutritious, rich in antibodies, and strengthens baby's immunity. Benefits of breastfeeding: provides complete nutrition, protects against infections, reduces risk of allergies and chronic diseases, promotes bonding, helps mother's uterus contract and return to normal size, aids maternal weight loss, and reduces risk of breast and ovarian cancer in mothers. Exclusive breastfeeding is recommended for first 6 months. Common challenges include sore nipples, engorgement, low milk supply, and latching difficulties. Solutions: ensure proper latch, feed frequently (8-12 times daily), stay hydrated, eat nutritious diet, rest well, and seek help from lactation consultant if needed.",
  
  breastfeedingDiet: "While breastfeeding, eat 500 extra calories daily. Include protein-rich foods, whole grains, fruits, vegetables, and plenty of fluids. Foods that boost milk supply: oats, fenugreek seeds, garlic, fennel seeds, almonds, dates, and green leafy vegetables. Avoid alcohol, limit caffeine, and some babies may react to dairy, soy, wheat, eggs, or spicy foods in mother's diet.",
  
  // MENTAL HEALTH
  mental: "Mood swings, anxiety, and emotional changes are completely normal during pregnancy due to hormonal fluctuations, physical discomfort, and life changes. You may feel happy one moment and tearful the next. This is normal. However, persistent sadness, hopelessness, loss of interest in activities, changes in appetite or sleep, difficulty bonding with baby, thoughts of self-harm, panic attacks, or extreme anxiety may indicate prenatal depression or anxiety requiring treatment. Don't hesitate to discuss your feelings with your doctor. Treatment may include counseling, therapy, support groups, and sometimes medication that's safe during pregnancy. Postpartum depression affects 10-20% of new mothers and includes persistent sadness, exhaustion, difficulty bonding with baby, and intrusive thoughts. It's treatable with professional help.",
  
  stressManagement: "Managing stress during pregnancy: practice deep breathing and meditation, do gentle exercises, get adequate sleep, talk to supportive friends and family, join pregnancy support groups, engage in hobbies you enjoy, attend prenatal classes, stay informed but avoid excessive googling, practice positive affirmations, and consider prenatal massage. Chronic stress can affect baby's development, so prioritizing mental health is crucial.",
  
  bondingWithBaby: "Bonding with baby during pregnancy strengthens emotional connection. Ways to bond: talk or sing to your baby, play music, gently massage your belly, involve your partner by letting them feel baby's movements, look at ultrasound pictures, prepare nursery together, read books about baby, and practice visualization of meeting your baby.",
  
  // COMPLICATIONS & WARNING SIGNS
  emergency: "Seek IMMEDIATE medical help if you experience: heavy vaginal bleeding (soaking a pad in an hour), severe abdominal or pelvic pain, severe headache with blurred vision or seeing spots, severe or persistent vomiting, high fever (over 101°F/38°C), chills, severe swelling of hands/face/around eyes (sign of preeclampsia), sudden weight gain, reduced or absent baby movements after 28 weeks, fluid leaking from vagina, painful urination or burning sensation, severe dizziness or fainting, chest pain or difficulty breathing, or severe injury from fall. Don't wait - these could be signs of serious complications requiring urgent care.",
  
  gestationalDiabetes: "Gestational diabetes is high blood sugar developing during pregnancy, usually detected at 24-28 weeks through glucose tolerance test. Risk factors include obesity, family history, previous gestational diabetes, and age over 25. Management includes blood sugar monitoring, healthy diet (controlled carbohydrates, more fiber), regular exercise, and sometimes insulin injections. Usually resolves after delivery but increases risk of type 2 diabetes later. Uncontrolled gestational diabetes can cause large baby (macrosomia), preterm birth, and other complications.",
  
  preeclampsia: "Preeclampsia is serious pregnancy complication with high blood pressure and protein in urine, usually after 20 weeks. Warning signs include severe headaches, vision changes (blurriness, seeing spots), upper abdominal pain, sudden swelling, nausea/vomiting in second half of pregnancy, and sudden weight gain. Risk factors include first pregnancy, previous preeclampsia, chronic hypertension, diabetes, kidney disease, and multiple pregnancy. Treatment includes blood pressure monitoring, medications, rest, and early delivery if severe. Can be life-threatening if left untreated (eclampsia - seizures).",
  
  anemia: "Anemia (low hemoglobin/iron deficiency) is common during pregnancy. Symptoms include fatigue, weakness, pale skin, dizziness, shortness of breath, rapid heartbeat, and cold hands/feet. Causes include insufficient iron intake, poor absorption, or blood loss. Treatment includes iron supplements (take with vitamin C for better absorption), iron-rich diet (red meat, spinach, lentils, fortified cereals), and avoiding tea/coffee with meals as they interfere with iron absorption. Severe anemia can cause preterm birth and low birth weight.",
  
  infections: "Common infections during pregnancy: Urinary Tract Infections (UTI) - frequent painful urination, burning, lower abdominal pain, treated with antibiotics. Vaginal Yeast Infections - itching, thick white discharge, treated with antifungal creams safe for pregnancy. Group B Strep - screening at 35-37 weeks, if positive, IV antibiotics during labor to protect baby. TORCH infections (Toxoplasmosis, Rubella, Cytomegalovirus, Herpes) can harm baby - practice good hygiene, avoid raw meat, avoid cat litter. Get flu shot and Tdap vaccine during pregnancy for protection.",
  
  // MEDICATIONS & SAFETY
  medications: "Always consult your doctor before taking ANY medication during pregnancy, including over-the-counter drugs and herbal supplements. SAFE medications (when prescribed): Paracetamol for pain/fever, some antibiotics like amoxicillin, certain allergy medications, antacids for heartburn, stool softeners for constipation. AVOID: Ibuprofen (especially third trimester), aspirin, certain antibiotics, acne medications (isotretinoin), some anti-nausea drugs, and most herbal supplements. Never self-medicate. Categories: Category A (safest), B, C, D (use only if benefits outweigh risks), X (contraindicated in pregnancy).",
  
  vaccinations: "Recommended vaccines during pregnancy: FLU SHOT (any trimester) - protects mother and baby from influenza. Tdap VACCINE (27-36 weeks) - protects against whooping cough (pertussis), immunity passes to baby. COVID-19 VACCINE (any trimester) - safe and recommended. AVOID live vaccines like MMR, varicella, and nasal flu vaccine during pregnancy. Get these before conception or after delivery.",
  
  // COMMON DISCOMFORTS
  nausea: "Morning sickness (nausea and vomiting) affects 70-80% of pregnant women, usually starts at 6 weeks and improves by 12-14 weeks. Despite the name, it can occur any time of day. Management tips: eat small frequent meals, keep crackers at bedside and eat before getting up, avoid triggers (strong smells, spicy/fatty foods), stay hydrated with small sips, eat bland foods (bananas, rice, toast), try ginger (tea, candies), vitamin B6 supplements, acupressure wristbands, and get fresh air. Severe vomiting (hyperemesis gravidarum) causing dehydration and weight loss requires medical treatment with IV fluids and anti-nausea medications.",
  
  heartburn: "Heartburn and acid reflux are common due to hormones relaxing esophageal sphincter and growing uterus pushing stomach upward. Relief measures: eat small frequent meals, avoid trigger foods (spicy, fatty, citrus, chocolate, caffeine), don't lie down immediately after eating, elevate head while sleeping, avoid tight clothing, chew gum to increase saliva, and drink milk. Safe antacids include calcium carbonate and magnesium hydroxide. Avoid antacids with aspirin or high sodium.",
  
  constipation: "Constipation affects many pregnant women due to hormones slowing digestion and iron supplements. Prevention: drink 8-10 glasses of water daily, eat high-fiber foods (whole grains, fruits, vegetables, prunes), exercise regularly, don't ignore urge to go, and establish routine bathroom time. Safe laxatives include fiber supplements and stool softeners. Avoid stimulant laxatives.",
  
  backPain: "Back pain is common due to weight gain, shifting center of gravity, hormones relaxing ligaments, and growing uterus. Relief measures: maintain good posture, avoid high heels, wear supportive shoes, use pregnancy pillow while sleeping, apply warm compress, get prenatal massages, do pelvic tilts and stretches, avoid heavy lifting, and use proper lifting technique (bend knees, not back). If severe or accompanied by fever/bleeding, consult doctor.",
  
  swelling: "Mild swelling (edema) in feet, ankles, and hands is normal especially in third trimester and hot weather, caused by extra fluid and pressure on blood vessels. Reduce swelling by: elevating feet, avoiding standing for long periods, staying hydrated, reducing salt intake, wearing comfortable shoes, and sleeping on left side. Sudden severe swelling especially of face/hands with headache/vision changes could indicate preeclampsia - seek immediate medical care.",
  
  // TRIMESTER-SPECIFIC CARE
  firstTrimester: "First trimester (Weeks 1-12) is crucial for baby's organ development. Key points: Take prenatal vitamins with folic acid, attend first prenatal visit (8-10 weeks), get early ultrasound, NT scan, blood tests done, manage morning sickness, avoid harmful substances, rest when tired, eat nutritious diet, stay hydrated. Baby's heart, brain, spinal cord, and major organs form. Miscarriage risk is highest in first trimester, so avoid strenuous activities. Most women don't show yet but experience significant symptoms.",
  
  secondTrimester: "Second trimester (Weeks 13-26) is often called the 'honeymoon period' as energy returns and nausea subsides. Key points: Baby bump becomes visible, feel baby movements, attend anomaly scan (18-22 weeks), get glucose tolerance test (24-28 weeks), baby's sex can be determined, start wearing maternity clothes, may experience round ligament pain, start preparing nursery, attend prenatal classes. This is usually the most comfortable trimester.",
  
  thirdTrimester: "Third trimester (Weeks 27-40) focuses on baby's growth and delivery preparation. Key points: Baby gains most weight, frequent urination increases, Braxton Hicks contractions begin, shortness of breath, difficulty sleeping, monitor baby movements daily, attend weekly prenatal visits from 36 weeks, watch for signs of labor, pack hospital bag, finish nursery, attend birth preparation classes, discuss birth plan with doctor. Baby's lungs mature and baby positions head-down for birth.",
  
  // TWINS & MULTIPLES
  twins: "Pregnancy with twins or multiples requires extra care and monitoring. More frequent prenatal visits and ultrasounds are needed. Higher risks include preterm birth, preeclampsia, gestational diabetes, and anemia. Nutritional needs increase - need more calories, protein, calcium, iron, and folic acid. Weight gain should be 16-24 kg for twins. Bed rest may be recommended. Delivery options depend on babies' positions - vaginal delivery possible if both head-down, otherwise C-section may be needed.",
  
  // WORK & LIFESTYLE
  work: "Most women can work throughout pregnancy if it's a normal, low-risk pregnancy and job doesn't involve heavy lifting, exposure to harmful chemicals, or excessive standing. Know your rights regarding maternity leave. Take short breaks frequently, stay hydrated, eat healthy snacks, avoid exposure to infections, and inform employer if you need modifications. Plan maternity leave in advance. Stop working if doctor advises due to complications.",
  
  travel: "Travel during pregnancy: FIRST TRIMESTER - generally safe but morning sickness and fatigue may make it uncomfortable. SECOND TRIMESTER (14-28 weeks) - best time to travel as energy is good and delivery isn't imminent. THIRD TRIMESTER - avoid travel after 36 weeks, airlines may restrict flying after 32 weeks. Tips: stay hydrated, walk every hour to prevent blood clots, wear compression stockings, keep medical records handy, wear seatbelt under belly, avoid areas with Zika or malaria, and get doctor's approval before traveling.",
  
  sexDuringPregnancy: "Sex during pregnancy is generally safe unless doctor advises against it due to complications like placenta previa, cervical insufficiency, or high-risk pregnancy. It won't harm the baby who is protected by amniotic fluid and uterus. Libido may increase (second trimester) or decrease (first and third trimesters) due to hormones and body changes. Try comfortable positions as pregnancy progresses. Avoid sex if water breaks or you have bleeding.",
  
  // POSTPARTUM
  postpartum: "Postpartum period (first 6 weeks after delivery) is crucial for recovery. Physical changes: vaginal bleeding (lochia) for 2-6 weeks, uterine contractions (afterpains), breast engorgement, perineal soreness, hemorrhoids, and fatigue. Self-care: rest when baby sleeps, ask for help, eat nutritious diet, stay hydrated, gentle walking, avoid heavy lifting, practice pelvic floor exercises, attend postpartum check-up at 6 weeks. Watch for warning signs: heavy bleeding, fever, severe pain, foul-smelling discharge, chest pain, severe headaches, or signs of postpartum depression.",
  
  postpartumRecovery: "Recovery after vaginal delivery: Expect vaginal soreness, use ice packs and sitz baths for comfort, pain should improve in 1-2 weeks. Recovery after C-section: Incision care is crucial, avoid heavy lifting for 6-8 weeks, pain peaks at 48 hours then improves, full recovery takes 6-8 weeks. Both: Vaginal bleeding gradually decreases, wait 6 weeks before resuming intercourse, use contraception as you can get pregnant even while breastfeeding, attend postpartum check-up, report any concerning symptoms immediately.",
};

// ---------------- SMART RESPONSE FUNCTION WITH ADVANCED MATCHING ----------------
function getAIResponse(message: string): string {
  const msg = message.toLowerCase().trim();
  
  // Greeting variations
  if (msg.match(/\b(hi|hello|hey|namaste|hlo|hii)\b/)) return pregnancyKnowledge.greeting;
  
  // Symptoms - comprehensive matching
  if (msg.match(/\b(symptom|vomit|nausea|morning sickness|sick|throw up|puke|queasy|feel bad|early sign|pregnancy sign|confirm pregnancy|how to know|am i pregnant)\b/)) 
    return pregnancyKnowledge.symptoms;
  
  if (msg.match(/\b(early pregnancy|first week|conception|implantation|missed period|late period|positive test)\b/)) 
    return pregnancyKnowledge.earlyPregnancy;
  
  if (msg.match(/\b(miscarriage|bleeding|spotting|lose baby|pregnancy loss|cramp|severe pain)\b/)) 
    return pregnancyKnowledge.miscarriageWarning;
  
  // Diet and nutrition
  if (msg.match(/\b(diet|food|eat|nutrition|meal|hungry|what to eat|what not to eat|avoid food|safe food)\b/)) 
    return pregnancyKnowledge.diet;
  
  if (msg.match(/\b(craving|aversion|pica|want to eat|desire|taste|chocolate|ice cream|sour|spicy)\b/)) 
    return pregnancyKnowledge.foodCravings;
  
  if (msg.match(/\b(water|hydration|drink|fluid|dehydrat|thirsty|coconut water|juice)\b/)) 
    return pregnancyKnowledge.hydration;
  
  if (msg.match(/\b(vitamin|supplement|folic acid|iron|calcium|tablet|pill|prenatal|multivitamin|omega|dha)\b/)) 
    return pregnancyKnowledge.vitamins;
  
  // Weight and body changes
  if (msg.match(/\b(weight|gain|lose|heavy|fat|bmi|overweight|underweight|how much weight)\b/)) 
    return pregnancyKnowledge.weight;
  
  if (msg.match(/\b(body change|skin|stretch mark|linea nigra|dark|nipple|varicose|swell|discharge|hair|gum|bleed)\b/)) 
    return pregnancyKnowledge.bodyChanges;
  
  // Baby movement and development
  if (msg.match(/\b(movement|kick|flutter|feel baby|quickening|when will|baby move|active|rolling|punch|hiccup)\b/)) 
    return pregnancyKnowledge.movement;
  
  if (msg.match(/\b(baby development|baby grow|fetus|embryo|trimester|week by week|how big|baby size|organ|brain|heart)\b/)) 
    return pregnancyKnowledge.babyDevelopment;
  
  // Exercise and physical activity
  if (msg.match(/\b(exercise|walk|yoga|gym|workout|physical activity|swim|cycling|fit|active|sport)\b/)) 
    return pregnancyKnowledge.exercise;
  
  if (msg.match(/\b(pelvic floor|kegel|pelvic muscle|urin|incontinence|leak)\b/)) 
    return pregnancyKnowledge.pelvicFloor;
  
  if (msg.match(/\b(prenatal yoga|yoga pose|stretch|meditation|relax)\b/)) 
    return pregnancyKnowledge.yoga;
  
  // Scans and medical tests
  if (msg.match(/\b(scan|ultrasound|sonography|test|nt scan|anomaly|dating scan|check|examine)\b/)) 
    return pregnancyKnowledge.scans;
  
  if (msg.match(/\b(3d|4d|image|picture|see baby|baby photo)\b/)) 
    return pregnancyKnowledge.ultrasound;
  
  if (msg.match(/\b(blood test|hemoglobin|anemia|sugar|diabetes|thyroid|hiv|hepatitis|rh factor|blood group)\b/)) 
    return pregnancyKnowledge.bloodTests;
  
  // Sleep and rest
  if (msg.match(/\b(sleep|rest|tired|fatigue|exhaust|position|side|pillow|insomnia|can't sleep|wake up)\b/)) 
    return pregnancyKnowledge.sleep;
  
  if (msg.match(/\b(rest|nap|relax|lie down|break|energy)\b/)) 
    return pregnancyKnowledge.restImportance;
  
  // Delivery and labor
  if (msg.match(/\b(delivery|labor|birth|contraction|water break|due date|give birth|deliver|pain)\b/)) 
    return pregnancyKnowledge.delivery;
  
  if (msg.match(/\b(normal delivery|vaginal|natural birth|push|spontaneous)\b/)) 
    return pregnancyKnowledge.normalDelivery;
  
  if (msg.match(/\b(c-section|cesarean|surgery|operation|csection|c section)\b/)) 
    return pregnancyKnowledge.cesarean;
  
  if (msg.match(/\b(epidural|pain relief|pain management|anesthesia|spinal)\b/)) 
    return pregnancyKnowledge.painManagement;
  
  // Breastfeeding
  if (msg.match(/\b(breastfeed|nurse|feeding|milk|colostrum|latch|nipple|breast|lactation|supply)\b/)) 
    return pregnancyKnowledge.breastfeeding;
  
  if (msg.match(/\b(breastfeeding diet|milk supply|increase milk|galactagogue|oats|fenugreek)\b/)) 
    return pregnancyKnowledge.breastfeedingDiet;
  
  // Mental health
  if (msg.match(/\b(mood|stress|anxiety|depress|sad|cry|emotional|worry|fear|mental health|feeling)\b/)) 
    return pregnancyKnowledge.mental;
  
  if (msg.match(/\b(stress management|cope|relax|calm|meditation|breathing|overwhelm)\b/)) 
    return pregnancyKnowledge.stressManagement;
  
  if (msg.match(/\b(bond|connect|talk to baby|sing|relationship|attachment)\b/)) 
    return pregnancyKnowledge.bondingWithBaby;
  
  // Complications and emergencies
  if (msg.match(/\b(emergency|danger|warning|problem|complication|risk|serious|urgent|hospital)\b/)) 
    return pregnancyKnowledge.emergency;
  
  if (msg.match(/\b(gestational diabetes|blood sugar|glucose|sugar test|gtt|insulin)\b/)) 
    return pregnancyKnowledge.gestationalDiabetes;
  
  if (msg.match(/\b(preeclampsia|high blood pressure|bp|hypertension|protein|urine|eclampsia|headache|vision)\b/)) 
    return pregnancyKnowledge.preeclampsia;
  
  if (msg.match(/\b(anemia|iron deficiency|hemoglobin|hb|pale|weak|dizzy)\b/)) 
    return pregnancyKnowledge.anemia;
  
  if (msg.match(/\b(infection|uti|yeast|discharge|itching|fever|sick|virus|bacteria)\b/)) 
    return pregnancyKnowledge.infections;
  
  // Medications and safety
  if (msg.match(/\b(medicine|medication|drug|paracetamol|antibiotic|safe|take|pill|dose)\b/)) 
    return pregnancyKnowledge.medications;
  
  if (msg.match(/\b(vaccine|vaccination|flu shot|tdap|immunization|injection)\b/)) 
    return pregnancyKnowledge.vaccinations;
  
  // Common discomforts
  if (msg.match(/\b(heartburn|acidity|acid reflux|burning|chest pain|indigestion)\b/)) 
    return pregnancyKnowledge.heartburn;
  
  if (msg.match(/\b(constipation|constipate|bowel|poop|hard stool|fiber|laxative)\b/)) 
    return pregnancyKnowledge.constipation;
  
  if (msg.match(/\b(back pain|backache|spine|lower back|posture)\b/)) 
    return pregnancyKnowledge.backPain;
  
  if (msg.match(/\b(swelling|swell|edema|puffy|feet|ankle|hand|face)\b/)) 
    return pregnancyKnowledge.swelling;
  
  // Trimester-specific
  if (msg.match(/\b(first trimester|early pregnancy|1st trimester|week 1|week 12)\b/)) 
    return pregnancyKnowledge.firstTrimester;
  
  if (msg.match(/\b(second trimester|2nd trimester|middle|week 13|week 26)\b/)) 
    return pregnancyKnowledge.secondTrimester;
  
  if (msg.match(/\b(third trimester|3rd trimester|last trimester|week 27|week 40|final)\b/)) 
    return pregnancyKnowledge.thirdTrimester;
  
  // Twins and multiples
  if (msg.match(/\b(twin|triplet|multiple|two babies|three babies)\b/)) 
    return pregnancyKnowledge.twins;
  
  // Work and lifestyle
  if (msg.match(/\b(work|job|office|maternity leave|working|employee|career)\b/)) 
    return pregnancyKnowledge.work;
  
  if (msg.match(/\b(travel|trip|flight|fly|vacation|journey|car|train)\b/)) 
    return pregnancyKnowledge.travel;
  
  if (msg.match(/\b(sex|intercourse|intimacy|sexual|husband|partner|safe)\b/)) 
    return pregnancyKnowledge.sexDuringPregnancy;
  
  // Postpartum
  if (msg.match(/\b(postpartum|after delivery|after birth|post delivery|recovery|lochia|bleeding after)\b/)) 
    return pregnancyKnowledge.postpartum;
  
  if (msg.match(/\b(postpartum recovery|healing|stitches|incision|cesarean recovery)\b/)) 
    return pregnancyKnowledge.postpartumRecovery;
  
  // Default response for unmatched queries
  return "I am your PregAI assistant 🤍 I can answer detailed questions about pregnancy symptoms, diet & nutrition, weight gain, baby movements & development, exercise, scans & tests, sleep, delivery & labor, breastfeeding, mental health, complications (gestational diabetes, preeclampsia, anemia), medications, vaccinations, common discomforts (nausea, heartburn, back pain), trimester-specific care, twins, work during pregnancy, travel, postpartum recovery, and much more. Please ask your specific question, and I'll provide detailed guidance. Remember to consult your doctor for medical confirmation and emergencies.";
}

// ---------------- COMPONENT ----------------
export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: pregnancyKnowledge.greeting,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: "user",
        content: msg,
        timestamp: new Date(),
      },
    ]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(msg),
        timestamp: new Date(),
      },
    ]);
    setIsTyping(false);
  };

  return (
    <MainLayout>
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #fce7f3, #fef3f4)",
          paddingTop: "80px",
          paddingBottom: "20px",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 20px" }}>
          {/* HEADER */}
          <div style={{ textAlign: "center", marginBottom: "10px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "bold",
                background: "linear-gradient(135deg,#ec4899,#f43f5e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "8px",
              }}
            >
              AI Pregnancy Assistant
            </h1>
            <p style={{ color: "#9ca3af", fontSize: "16px" }}>
              Get instant answers to pregnancy questions
            </p>
          </div>

          {/* CHAT BOX */}
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            {/* MESSAGES */}
            <div
              style={{
                height: "250px",
                overflowY: "auto",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                    flexDirection: m.role === "user" ? "row-reverse" : "row",
                  }}
                >
                  {m.role === "user" ? (
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg,#ec4899,#f43f5e)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <User size={20} color="white" />
                    </div>
                  ) : (
                    <img
                      src={chatbotAvatar}
                      alt="AI"
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <div
                    style={{
                      maxWidth: "75%",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      alignItems: m.role === "user" ? "flex-end" : "flex-start",
                    }}
                  >
                    <div
                      style={{
                        padding: "12px 16px",
                        borderRadius: "12px",
                        background:
                          m.role === "user"
                            ? "linear-gradient(135deg,#ec4899,#f43f5e)"
                            : "#f3f4f6",
                        color: m.role === "user" ? "white" : "#1f2937",
                        fontSize: "15px",
                        lineHeight: "1.6",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {m.content}
                    </div>
                    <span style={{ fontSize: "12px", color: "#9ca3af" }}>
                      {m.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <img
                    src={chatbotAvatar}
                    alt="AI"
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: "12px",
                      background: "#f3f4f6",
                      color: "#9ca3af",
                      fontSize: "14px",
                      display: "flex",
                      gap: "4px",
                      alignItems: "center",
                    }}
                  >
                    <Sparkles size={16} />
                    AI is typing...
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* QUICK QUESTIONS */}
            <div
              style={{
                padding: "16px 20px",
                borderTop: "1px solid #f3f4f6",
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "20px",
                    background: "#f1f5f9",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    gap: "6px",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#475569",
                  }}
                >
                  <Sparkles size={14} />
                  {q}
                </button>
              ))}
            </div>

            {/* INPUT */}
            <div
              style={{
                padding: "16px 20px",
                borderTop: "1px solid #f3f4f6",
                display: "flex",
                gap: "12px",
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your question..."
                style={{
                  flex: 1,
                  height: "48px",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                  padding: "0 12px",
                  fontSize: "15px",
                }}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: "none",
                  background: "linear-gradient(135deg,#ec4899,#f43f5e)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  opacity: isTyping ? 0.6 : 1,
                }}
              >
                <Send size={20} color="white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}