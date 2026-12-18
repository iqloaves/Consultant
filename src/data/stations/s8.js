// Maternal and newborn, children and young people, communication and mental health stations (format in build.js).
export default `
# Maternal and newborn care
## Antenatal abdominal palpation | 10 | Tape measure; Fetal Doppler; Couch
? Carry out an abdominal examination for {name} at 34 weeks.
@intro @hh @priv
- Ask the woman to empty her bladder >> A full bladder alters fundal height and is uncomfortable
- Lie semi-recumbent with a wedge to the left >> Prevents supine hypotension from pressure on the vena cava
- Measure symphysis–fundal height with the tape face down >> Hiding the numbers avoids bias; height in cm ≈ weeks after 24
- Palpate for lie, presentation and engagement >> Plans for birth
- Listen to the fetal heart for one minute and compare with the maternal pulse >> Confirms the fetal heart, not the mother’s
@close @doc
v Breech presentation >> Hard round head at the fundus; refer for external version discussion
v Small for dates >> Measurement below the centile line needs a growth scan

## Postnatal check of the mother | 10 | Thermometer; Observation chart; Sanitary pads
? Do a postnatal check for {name} on day 2.
@intro @hh @priv
- Check vital signs >> Fever suggests infection; high blood pressure suggests pre-eclampsia
- Check the fundus is firm and below the umbilicus >> A soft uterus causes bleeding
- Ask about lochia amount and smell >> Heavy or offensive loss means haemorrhage or infection
- Check breasts, perineum, bladder and bowels >> Common postnatal problems
- Check the calves and ask about mood >> Thrombosis and depression are serious risks
@close @doc
v After caesarean birth >> Check the wound and give thromboprophylaxis advice

## Supporting breastfeeding | 8 | Pillows; Breastfeeding leaflet
? Help {name} attach the baby to the breast.
@intro @hh
- Hold the baby close, nose to nipple, head free to tilt >> Allows a wide gape
- Wait for a wide open mouth then bring the baby to the breast >> Deep attachment prevents sore nipples
- Check: chin touching breast, more areola above the top lip, slow deep sucks >> Signs of good attachment
- Explain feeding cues and frequency (8–12 feeds in 24 hours) >> Supports milk supply
@doc
v Hand expressing >> Massage, then compress behind the areola rhythmically | Sterile cup
v Sore cracked nipples >> Recheck attachment rather than stop feeding

## Newborn initial examination | 10 | Infant scales; Tape measure; Thermometer
? Examine {name}’s baby at birth.
@intro @hh
- Assess the Apgar score at 1 and 5 minutes >> Colour, heart rate, reflexes, tone, breathing
- Dry, keep warm and skin-to-skin >> Newborns lose heat fast
- Weigh and measure head circumference >> Baseline for growth
- Check for obvious abnormalities: palate, spine, anus >> Early detection
- Give vitamin K with parental consent >> Prevents bleeding disease of the newborn
@doc
v Preterm baby >> Plastic bag wrap and transfer to the neonatal team
v Baby born to a mother on opioids >> Watch for withdrawal

## Newborn blood spot test | 6 | Blood spot card; Heel lancet; Non-sterile gloves; Gauze
? Take the newborn blood spot sample from {name}’s baby on day 5.
@intro @hh
- Confirm consent and baby details on the card >> Ensures correct results
- Warm the heel and use the outer side of the heel >> Avoids the heel bone and nerves
- Let a single drop fill each circle from one side >> Layering spoils the result
- Press gauze and let the card dry flat >> Wet cards are rejected
@sharps @doc
v Baby had a blood transfusion >> Note the date; a repeat test may be needed

## Neonatal jaundice assessment | 6 | Transcutaneous bilirubin meter; Treatment chart
? {name}’s baby looks yellow on day 3.
@intro
- Check age at onset >> Jaundice in the first 24 hours is always abnormal
- Measure bilirubin and plot on the treatment chart >> Decides on phototherapy
- Assess feeding, wet nappies and stools >> Poor feeding worsens jaundice
@doc
v Phototherapy >> Eye protection, maximal skin exposure, temperature and fluids
v Prolonged jaundice >> Pale stools need urgent referral

# Children and young people
## Paediatric observations | 8 | Paediatric oxygen probe; Thermometer; Paediatric early warning chart
? Take observations for {name}, aged 2.
@intro @hh
- Count breathing first while the child is calm >> Crying raises the rate
- Look for recession, nasal flaring and grunting >> Signs of distress
- Heart rate, capillary refill, temperature and saturations >> Full set
- Plot on the age-appropriate early warning chart >> Normal ranges vary by age
@doc
v Infant >> Use the apex or brachial pulse
v Parent anxious >> Parental concern is a red flag and should be escalated

## Weighing and plotting growth | 5 | Infant scales; Growth chart
? Weigh {name}, aged 9 months.
@intro @hh
- Calibrate scales and weigh without clothing or nappy >> Accurate results
- Plot on the correct growth chart >> Shows growth trend
- Compare with previous centiles >> Crossing two centiles is concerning
@doc
v Older child >> Height and body mass index centiles

## Giving oral medicine to a child | 6 | Oral syringe; Medicine chart
? Give {name}, aged 3, a liquid antibiotic.
@intro @hh
! Check the dose is weight-based and within range >> Children are at high risk of dosing errors
- Use an oral syringe, not a spoon >> Accurate measurement
- Aim at the inside of the cheek slowly >> Reduces choking and spitting
- Involve the parent and praise the child >> Improves cooperation
@doc
v Refuses medicine >> Never hide medicines without a covert plan; try another formulation

## Assessing dehydration in a child | 6 | Infant scales; Paediatric early warning chart
? {name}, aged 18 months, has had diarrhoea and vomiting.
@intro
- Ask about wet nappies and fluid intake >> Shows hydration
- Look for dry mucous membranes, sunken eyes, reduced tears >> Signs of dehydration
- Check capillary refill and heart rate >> Signs of shock
- Weigh and compare >> Weight loss estimates fluid deficit
@doc
v Oral rehydration >> Small frequent amounts of oral rehydration solution | Oral rehydration solution
v Shocked child >> 10 mL/kg fluid bolus and escalate

## Safeguarding concern in a child | 8 | Body map
? {name}, aged 4, has unexplained bruises.
@noctx
- Listen and record the child’s own words >> Accurate records protect the child
- Do not promise to keep secrets >> You must share safeguarding concerns
! Report to the safeguarding lead the same day >> Delay places the child at risk
- Document injuries on a body map >> Evidence for professionals
v Bruising in a non-mobile baby >> Always needs a safeguarding referral

# Communication and mental health
## Breaking bad news | 10 | Quiet room
? Support {name} when sharing difficult news with the doctor.
@intro
- Set the scene: private room, no interruptions, sit down >> Respect and dignity
- Find out what the person already knows >> Starts from their understanding
- Warning shot, then clear language >> Prepares them
- Allow silence and acknowledge emotion >> Gives time to absorb
- Plan next steps and support >> Reduces uncertainty
@doc
v Relative on the telephone >> Check identity and consent; offer to see in person

## De-escalating an angry patient | 6 | Alarm
? {name} is shouting at the nurses’ station.
@noctx
- Stay calm, keep a safe distance and an exit >> Personal safety
- Use a low, calm voice and listen >> Lowers tension
- Acknowledge feelings and offer choices >> Gives back control
- Call for help early if escalating >> Prevents harm
- Report the incident >> Learning and support
v Confused patient >> Look for causes of delirium such as pain or infection

## Mental state examination | 10 | Mental state examination form
? Carry out a mental state examination for {name}.
@intro
- Appearance and behaviour >> Self-care and agitation
- Speech: rate, volume, tone >> Pressured speech in mania
- Mood and affect >> Low mood in depression
- Thought form and content, including suicidal thoughts >> Risk assessment
- Perception: hallucinations >> Psychosis
- Cognition and insight >> Capacity and engagement
@doc
v Older adult >> Add a cognitive screening tool

## Suicide risk assessment | 10 | Risk assessment form
? {name} says they cannot go on.
@intro
! Ask directly about suicidal thoughts and plans >> Asking does not increase risk
- Explore plan, means, previous attempts and protective factors >> Gauges risk level
- Remove means where possible and keep the patient safe >> Prevents harm
- Escalate to the mental health team >> Specialist assessment
@doc
v Young person >> Involve parents unless unsafe
v Patient wants to leave >> Seek urgent senior review; consider legal powers

## Assessing capacity | 8 | Capacity assessment form
? Assess whether {name} can decide about treatment.
@intro
- Start by assuming capacity >> Legal principle
- Can they understand, retain, weigh and communicate the information? >> The four-part test
- Support them to decide: time, aids, interpreter >> Required before judging capacity
- Record the decision-specific assessment >> Capacity is specific to a decision and time
@doc
v Lacks capacity >> Best-interests decision with family and advocate

## Communicating with a patient with dementia | 6 | Memory aid
? Help {name}, who has dementia, at lunchtime.
@intro
- Approach from the front and use their name >> Reduces startle
- Short sentences and one question at a time >> Easier to process
- Use their life history and preferences >> Person-centred care
- Look for pain or distress behind behaviour >> Behaviour is communication
@doc
v Distressed at sunset >> Calm environment, reassurance, check needs

## SBAR handover | 4 | Observation chart; Telephone
? Escalate {name}’s deterioration to the doctor.
@noctx
- Situation: who you are and the concern >> Gets attention quickly
- Background: relevant history >> Context
- Assessment: observations and early warning score >> Shows severity
- Recommendation: what you need and by when >> Clear request
v Doctor does not come >> Escalate to the next senior
`;
