// Wound and tissue care, moving and handling stations (format in build.js).
export default `
# Wound and tissue care
## Simple wound dressing (aseptic technique) | 12 | Sterile dressing pack; Sterile saline; Dressing; Detergent wipes; Non-sterile gloves; Disposable apron
? Redress {name}’s surgical wound.
@intro @hh @tray @priv
- Give analgesia beforehand if needed >> Pain makes dressing changes distressing
@ppe
- Remove the old dressing and assess for leakage >> Shows exudate amount and type
@hh
- Open the pack aseptically and protect key parts >> Prevents contamination
- Assess the wound: size, bed, exudate, edges, surrounding skin, pain >> Baseline for healing and signs of infection
- Clean only if needed with warmed saline from clean to dirty >> Cold solutions slow healing; unnecessary cleaning damages new tissue
- Apply a dressing suited to the wound and secure it >> The right moisture balance speeds healing
@close @doc
v Infected wound >> Take a swab after cleansing and escalate; consider an antimicrobial dressing | Culture swab
v Cavity wound >> Loosely pack with a ribbon or cavity dressing to avoid pressure | Cavity dressing
v Wound with a drain >> Dress the drain site separately and secure the drain

## Removing sutures | 8 | Sterile dressing pack; Stitch cutter; Sterile forceps; Adhesive skin closure strips; Sterile saline; Sharps bin
? Remove alternate sutures from {name}’s wound.
@intro @hh @tray
- Check the wound has healed and the prescription for removal >> Early removal risks dehiscence
- Lift the knot with forceps and cut close to the skin >> Avoids pulling contaminated suture through the wound
- Pull the suture through towards the wound >> Prevents opening the wound
@sharps
- Apply adhesive skin closure strips if gaps appear >> Support the wound edges
@close @doc
v Alternate removal >> Remove every other suture first and check healing
v Continuous subcuticular suture >> Cut one end and pull out from the other

## Removing skin staples | 6 | Staple remover; Sterile dressing pack; Sterile saline; Sharps bin
? Remove {name}’s skin staples.
@intro @hh @tray
- Place the remover under the middle of the staple and squeeze fully >> Bends the staple so the legs lift out
- Lift the staple out vertically >> Reduces pain and tissue damage
- Apply adhesive skin closure strips if needed >> Supports healing edges
@sharps @close @doc
v Long abdominal wound >> Remove alternate staples first and review

## Wound drain removal | 6 | Sterile dressing pack; Stitch cutter; Gauze; Dressing; Specimen pot
? Remove {name}’s surgical drain as prescribed.
@intro @hh @tray
- Check drainage volume is within the removal criteria >> Persistent high output means fluid still collecting
- Release suction if present >> Removing under suction damages tissue
- Cut the securing suture and withdraw steadily as the patient breathes out >> Reduces pain
- Check the drain is intact and dress the site >> A retained fragment needs surgery
@close @doc
v Tip for culture >> Cut the tip into a sterile pot if infection is suspected
v Chest drain removal >> Remove at the end of expiration or a Valsalva to prevent air entry

## Compression bandaging for venous leg ulcer | 12 | Compression bandage kit; Hand-held Doppler; Tape measure; Emollient
? Apply compression for {name}’s venous leg ulcer.
@intro @hh
! Check ankle-brachial pressure index is between 0.8 and 1.3 before compression >> Compression on an ischaemic leg can cause amputation
- Wash and moisturise the leg >> Keeps skin healthy
- Apply bandages from the toes to below the knee with even overlap and tension >> Graduated pressure improves venous return
- Check toes for colour and sensation >> Too tight compromises circulation
@doc
v Ankle-brachial pressure index measurement >> Doppler pressures at the arm and ankle; ankle ÷ highest arm | Hand-held Doppler
v Compression hosiery >> Measure the ankle and calf for correct class | Compression stockings

## Pressure ulcer grading and care | 8 | Pressure ulcer grading tool; Camera for wound photos; Dressings
? {name} has a sacral wound. Grade and plan care.
@intro @hh @priv
- Category 1: intact skin, non-blanching redness >> Earliest stage and reversible
- Category 2: partial-thickness loss or blister >> Shallow open wound
- Category 3: full-thickness loss, fat may be visible >> Deeper tissue loss
- Category 4: bone, tendon or muscle exposed >> The most severe
! Report and escalate per policy and adjust repositioning and mattress >> Pressure damage is a safety incident and needs action
@doc
v Unstageable >> Base covered by slough or eschar; cannot be graded until visible
v Deep tissue injury >> Purple or maroon intact skin; will likely deteriorate
v Device-related >> Check under masks, tubes and splints

## Burn first aid | 5 | Cool running water; Cling film; Observation chart
? {name} spilled boiling water on the forearm. Give first aid.
! Cool the burn with running tap water for 20 minutes >> Cooling within 3 hours reduces burn depth
- Remove jewellery and clothing near the burn unless stuck >> Swelling makes rings constrict
- Cover loosely with cling film lengthways >> Protects the wound and reduces pain
- Keep the patient warm >> Cooling a large burn causes hypothermia
- Estimate size and depth and refer if needed >> Larger or deeper burns need specialist care
@noctx
v Chemical burn >> Irrigate for at least 20 minutes; remove contaminated clothing safely
v Child >> Keep warm and refer more readily; consider safeguarding
v Electrical burn >> Make the scene safe first; ECG needed

## Skin tear management | 6 | Sterile saline; Non-adherent dressing; Skin-friendly tape
? {name}, aged 89, has a skin tear on the forearm.
@intro @hh
- Control bleeding and clean with saline >> Prevents infection
- Gently ease the flap back into place with a moist swab >> Preserves tissue
- Apply a non-adherent dressing and mark the direction of removal >> Prevents tearing the flap when removed
@doc
v Prevention >> Long sleeves, emollients and careful handling

# Moving, handling and mobility
## Repositioning in bed with slide sheets | 8 | Slide sheets; Pillows; Bed with height control
? Move {name} up the bed and turn to the side.
@intro @hh
- Check the care plan and number of staff needed >> Safe handling plan prevents injury
- Raise the bed to waist height >> Protects carers’ backs
- Insert the slide sheet by rolling and unrolling >> Reduces friction and shear
- Use a stable stance and move on a count >> Coordinated movement prevents strain
- Remove the slide sheet after use >> Left in place it causes the patient to slip
@comfort @doc
v 30° tilt >> Pillows behind the back to tilt without full side-lying
v Log roll for spinal injury >> At least three staff with one holding the head

## Hoist transfer bed to chair | 12 | Hoist; Correct-sized sling
? Transfer {name} from bed to chair with a hoist.
@intro @hh
! Check the hoist service date and the sling size and condition >> Faulty equipment causes falls
- Two trained staff present >> Safe operation
- Fit the sling with the correct loop attachments for the patient >> Ensures a stable position
- Raise slowly, steadying the patient, and lower into the chair >> Prevents swinging and injury
@comfort @doc
v Standing hoist >> For patients who can bear some weight | Standing aid
v Bariatric hoist >> Check the safe working load

## Assisting a patient to walk with a frame | 6 | Walking frame; Non-slip footwear
? Help {name} walk to the bathroom.
@intro @hh
- Check the frame height (wrist level) and non-slip footwear >> Correct height supports posture
- Stand on the weaker side, slightly behind >> Ready to support
- Frame first, then weak leg, then strong leg >> Stable gait pattern
@comfort @doc
v Walking stick >> Hold on the stronger side | Walking stick
v Crutches non-weight-bearing >> Crutches and injured leg together, then good leg | Crutches

## Falls risk assessment and prevention | 8 | Falls risk tool; Low bed; Call bell
? Assess {name}’s risk of falling.
@intro
- Ask about previous falls and fear of falling >> Previous falls predict future falls
- Check lying and standing blood pressure, vision, continence and medicines >> Common reversible causes
- Assess gait and mobility aids >> Guides safety measures
- Plan: low bed, call bell, footwear, lighting and toilet routine >> Multifactorial plans reduce falls
@doc
v After a fall >> Check for injury before moving; head injury observations if on anticoagulants
v Patient with delirium >> Closer observation in a visible bay

## Sitting a patient out of bed | 6 | Chair; Non-slip footwear
? Help {name} from bed to chair.
@intro @hh
- Sit the patient on the edge of the bed for a minute >> Allows blood pressure to adjust
- Feet flat, lean forward, stand on a count >> Uses natural movement
- Pivot to the chair and sit slowly >> Reduces strain
@comfort @doc
v Postural hypotension >> Stand slowly, sit back if dizzy, check blood pressure
v Transfer board >> For patients who cannot stand | Transfer board

## Anti-embolism stockings | 6 | Anti-embolism stockings; Tape measure
? Fit anti-embolism stockings for {name} before surgery.
@intro @hh
- Assess for contraindications: peripheral arterial disease, neuropathy, leg ulcers >> Stockings can cause ischaemia
- Measure leg circumference and length >> Wrong size creates a tourniquet effect
- Apply smoothly without wrinkles, heel pocket in place >> Wrinkles cause pressure damage
- Remove daily to check skin >> Detects pressure damage
@doc
v Thigh-length >> Measure the thigh circumference as well

## Applying a sling | 4 | Broad arm sling
? Apply a broad arm sling for {name}’s wrist injury.
@intro
- Support the arm across the chest with the hand slightly raised >> Reduces swelling
- Tie the knot at the side of the neck, padded >> Avoids pressure on the spine
- Check fingers for colour and movement >> Detects circulatory compromise
@doc
v High arm sling >> For hand injuries to elevate further
v Collar and cuff >> For upper arm fractures to allow gravity traction

## Cast care | 6 | Pillows; Observation chart
? Teach {name} to care for a new plaster cast.
@intro
- Elevate the limb >> Reduces swelling
- Keep the cast dry and do not insert objects >> Wet plaster softens; objects cause wounds
- Watch for pain, numbness, colour change and swelling >> Signs of compartment syndrome
@doc
v Fibreglass cast >> Lighter and sets quickly but still must be kept dry
`;
