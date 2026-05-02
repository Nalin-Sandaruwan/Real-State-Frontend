# UI Design Context - Luxury Hotel Landing Page

> [!IMPORTANT]
> **AI AGENT RULES:**
> 1. Always prioritize the design specifications in this file over generic styling.
> 2. Maintain the exact dimensions, font families (Plus Jakarta Sans), and hex color codes provided.
> 3. Use the section names herein as the primary source of truth for component naming and hierarchy.
> 4. Ensure all layout choices follow the relative positioning and pixel-perfect offsets specified.

This document contains the design specifications and CSS tokens for the Luxury Hotel landing page.


## General Layout
- **Landing Page Container**
  - Width: 1920px
  - Height: 6903px
  - Background: #FFFFFF
  - Position: Relative

## Background Sections
- **Background 01**
  - Position: top 168px
  - Height: 1844px
  - Gradient: `linear-gradient(180deg, #FFFFFF 0%, #E8F6FE 50%, #FFFFFF 100%)`
- **Background 02**
  - Position: top 2012px
  - Height: 1920px
  - Gradient: `linear-gradient(180deg, #FFFFFF 0%, #E8F6FE 50%, #FFFFFF 100%)`
- **Background 03**
  - Position: top 4731px
  - Height: 1572px
  - Gradient: `linear-gradient(180deg, #FFFFFF 0%, #E8F6FE 50%, #FFFFFF 100%)`

## Navbar Section
- **Location**: Top 52px, Height 64px
- **Links**: Plus Jakarta Sans, 18px, Weight 500, Color #141414
- **Logo**: Plus Jakarta Sans, 38px, Weight 500, Color #141414
- **Contact Info**: Email and Number in Navbar (18px, Weight 500)
- **Button**: 221x58px, #141414 background, White text, 18px Weight 500

## Hero Section
- **Hero Image**: Background image (michael-brown-unsplash) + Gradients
- **Hero Title**: Plus Jakarta Sans, 72px, Weight 500, Line-height 100px, Color #141414
- **Hero Description**: 18px, Color #141414, Center aligned
- **Booking Form**: 1620x102px, White background, rounded (9999px)
  - Inputs: #F7F6F6 background, rounded, Label 18px Weight 500

## Brand Description (Intro)
- **Description Text**: Plus Jakarta Sans, 42px, Weight 500, Line-height 62px, Color #141414

## Why Choose Us (Why Section)
- **Title**: Plus Jakarta Sans, 62px, Weight 500, Line-height 88px
- **Stats**: 72px Title, 24px Description (Weight 500)
- **Features**: 24px Text, Icon Container #A3F364 (Green)
- **Image**: 692x240px, Blueish background (#1D89C8)

## Access & Amenities (Access Section)
- **Title**: 62px Heading
- **Description**: 18px Body text (#9C9C9C)
- **Stat Cards**: 24px Value/Description
- **Button**: #141414, Rounded

## Signature Offerings (Signature Section)
- **Title**: 62px Heading
- **Description Cards**: White background, 24px Description text
- **Images**: 512x680px (or 727x680px for third), Rounded 32px

## Reviews Section
- **Title**: 62px Heading
- **Review Cards**: White background, Rounded 24px
- **Review Text**: 42px Heading style (Weight 500)
- **Reviewer Info**: 24px Name

## Footer Section
- **Divider**: Top 5912px, Color #CFCFCF
- **Links**: Categorized columns
  - Headings: 18px (#9C9C9C)
  - Links: 24px-32px (#141414, Weight 500)
- **Updates/Newsletter**: #F7F6F6 Input, #141414 Button
- **Social Icons**: Grouped in white container with 42px radius

## Design Tokens Summary
- **Primary Font**: Plus Jakarta Sans
- **Colors**:
  - Main Text/Buttons: #141414
  - Secondary Text: #9C9C9C
  - Accent (Blue): #1D89C8
  - Accent (Green): #A3F364
  - Background Light: #FFFFFF
  - Input Background: #F7F6F6
  - Divider: #CFCFCF
- **Border Radius**:
  - Buttons/Forms: 9999px
  - Section Cards: 42px
  - Image Cards: 32px
  - Small Cards: 20px-24px

---

### Raw CSS Specifications (Reference)

```css
/* Landing Page */

position: relative;
width: 1920px;
height: 6903px;

background: #FFFFFF;


/* Background 03 */

position: absolute;
width: 1920px;
height: 1572px;
left: 0px;
top: 4731px;

background: linear-gradient(180deg, #FFFFFF 0%, #E8F6FE 50%, #FFFFFF 100%);


/* Background 02 */

position: absolute;
width: 1920px;
height: 1920px;
left: 0px;
top: 2012px;

background: linear-gradient(180deg, #FFFFFF 0%, #E8F6FE 50%, #FFFFFF 100%);


/* Background 01 */

position: absolute;
width: 1920px;
height: 1844px;
left: 0px;
top: 168px;

background: linear-gradient(180deg, #FFFFFF 0%, #E8F6FE 50%, #FFFFFF 100%);


/* Footer Section */

position: absolute;
width: 1920px;
height: 991px;
left: 0px;
top: 5912px;



/* Footer Image */

position: absolute;
width: 1920px;
height: 600px;
left: 0px;
top: 6303px;

background: linear-gradient(180deg, rgba(255, 255, 255, 0) 61.95%, rgba(255, 255, 255, 0.43) 100%), #1D89C8;


/* Footer Links Container */

position: absolute;
width: 1426px;
height: 247px;
left: 150px;
top: 5984px;



/* Footer Links */

position: absolute;
width: 200px;
height: 159px;
left: 150px;
top: 5984px;



/* Footer Link */

position: absolute;
width: 200px;
height: 40px;
left: 150px;
top: 6039px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 32px;
line-height: 40px;

color: #141414;



/* Footer Link */

position: absolute;
width: 172px;
height: 40px;
left: 150px;
top: 6103px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 32px;
line-height: 40px;

color: #141414;



/* Footer Link */

position: absolute;
width: 56px;
height: 23px;
left: 150px;
top: 5984px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #9C9C9C;



/* Footer Links */

position: absolute;
width: 249px;
height: 247px;
left: 680px;
top: 5984px;



/* Footer Link */

position: absolute;
width: 100px;
height: 23px;
left: 680px;
top: 5984px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #9C9C9C;



/* Footer Link */

position: absolute;
width: 249px;
height: 30px;
left: 680px;
top: 6039px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 216px;
height: 30px;
left: 680px;
top: 6093px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 166px;
height: 30px;
left: 680px;
top: 6147px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 158px;
height: 30px;
left: 680px;
top: 6201px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Links */

position: absolute;
width: 168px;
height: 247px;
left: 1071px;
top: 5984px;



/* Footer Link */

position: absolute;
width: 65px;
height: 23px;
left: 1071px;
top: 5984px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #9C9C9C;



/* Footer Link */

position: absolute;
width: 130px;
height: 30px;
left: 1071px;
top: 6039px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 163px;
height: 30px;
left: 1071px;
top: 6093px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 168px;
height: 30px;
left: 1071px;
top: 6147px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 82px;
height: 30px;
left: 1071px;
top: 6201px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Links */

position: absolute;
width: 195px;
height: 247px;
left: 1381px;
top: 5984px;



/* Footer Link */

position: absolute;
width: 71px;
height: 23px;
left: 1381px;
top: 5984px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #9C9C9C;



/* Footer Link */

position: absolute;
width: 138px;
height: 30px;
left: 1381px;
top: 6039px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 158px;
height: 30px;
left: 1381px;
top: 6093px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 188px;
height: 30px;
left: 1381px;
top: 6147px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Footer Link */

position: absolute;
width: 195px;
height: 30px;
left: 1381px;
top: 6201px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Divider */

position: absolute;
width: 1620px;
height: 0px;
left: 150px;
top: 5912px;

border: 1px solid #CFCFCF;


/* Footer Container */

position: absolute;
width: 1620px;
height: 356px;
left: 150px;
top: 6366px;



/* Footer Background */

position: absolute;
width: 1620px;
height: 356px;
left: 150px;
top: 6366px;

background: #FFFFFF;
border-radius: 42px;


/* Social Icons Container */

position: absolute;
width: 648px;
height: 212px;
left: 270px;
top: 6438px;



/* Vector */

position: absolute;
width: 118.06px;
height: 169.38px;
left: 799.94px;
top: 6480.62px;

background: #141414;


/* Vector */

position: absolute;
width: 98.28px;
height: 121.05px;
left: 677.24px;
top: 6480.62px;

background: #141414;


/* Vector */

position: absolute;
width: 20.45px;
height: 163.67px;
left: 625.06px;
top: 6438px;

background: #141414;


/* Vector */

position: absolute;
width: 107.51px;
height: 118.41px;
left: 499.36px;
top: 6483.26px;

background: #141414;


/* Vector */

position: absolute;
width: 98.28px;
height: 121.05px;
left: 382.82px;
top: 6483.26px;

background: #141414;


/* Vector */

position: absolute;
width: 93.44px;
height: 163.67px;
left: 270px;
top: 6438px;

background: #141414;


/* Updates Container */

position: absolute;
width: 592px;
height: 125px;
left: 1078px;
top: 6470px;



/* Updates Title */

position: absolute;
width: 155px;
height: 23px;
left: 1078px;
top: 6470px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Updates Content Container */

position: absolute;
width: 592px;
height: 78px;
left: 1078px;
top: 6517px;



/* Input Field */

position: absolute;
width: 592px;
height: 78px;
left: 1078px;
top: 6517px;

background: #F7F6F6;
border-radius: 9999px;


/* Input Label */

position: absolute;
width: 163px;
height: 23px;
left: 1150px;
top: 6544px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 20px;
height: 16px;
left: 1120px;
top: 6548px;

background: #141414;


/* Button Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 159px;
height: 58px;
left: 1501px;
top: 6527px;

background: #141414;
border-radius: 9999px;


/* Button Text */

width: 77px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Reviews Section */

position: absolute;
width: 1620px;
height: 821px;
left: 150px;
top: 4911px;



/* Reviews Title Container */

position: absolute;
width: 1153px;
height: 176px;
left: 150px;
top: 4911px;



/* Reviews Title */

position: absolute;
width: 712px;
height: 176px;
left: 591px;
top: 4911px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 62px;
line-height: 88px;
/* or 142% */

color: #141414;



/* Feature Container */

position: absolute;
width: 194px;
height: 30px;
left: 150px;
top: 4925px;



/* Feature Text */

position: absolute;
width: 168px;
height: 30px;
left: 176px;
top: 4925px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Vector */

position: absolute;
width: 10px;
height: 10px;
left: 150px;
top: 4935px;

background: #1D89C8;


/* Reviews Content Container */

position: absolute;
width: 1567px;
height: 429px;
left: 203px;
top: 5071px;



/* Review Text Container */

position: absolute;
width: 1288px;
height: 186px;
left: calc(50% - 1288px/2);
top: 5314px;



/* Button Container */

position: absolute;
width: 128px;
height: 55px;
left: 1476px;
top: 5328px;



/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 1476px;
top: 5328px;

background: #141414;
border-radius: 9999px;


/* Vector */

width: 16px;
height: 12px;

background: #FFFFFF;
transform: matrix(-1, 0, 0, 1, 0, 0);

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 1549px;
top: 5328px;

background: #141414;
border-radius: 9999px;


/* Vector */

width: 16px;
height: 12px;

background: #FFFFFF;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Review Text */

position: absolute;
width: 1071px;
height: 186px;
left: 316px;
top: 5314px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 42px;
line-height: 62px;
/* or 148% */

color: #141414;



/* Review Container */

position: absolute;
width: 250px;
height: 62px;
left: 203px;
top: 5133px;



/* Reviews Image 01 */

position: absolute;
width: 62px;
height: 62px;
left: 203px;
top: 5133px;

background: #1D89C8;


/* Reviewer Name */

position: absolute;
width: 160px;
height: 30px;
left: 293px;
top: 5149px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Review Container */

position: absolute;
width: 253px;
height: 62px;
left: 1517px;
top: 5071px;



/* Reviews Image 03 */

position: absolute;
width: 62px;
height: 62px;
left: 1517px;
top: 5071px;

background: #1D89C8;


/* Reviewer Name */

position: absolute;
width: 163px;
height: 30px;
left: 1607px;
top: 5087px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Review Container */

position: absolute;
width: 324px;
height: 62px;
left: 798px;
top: 5210px;



/* Reviews Image 02 */

position: absolute;
width: 62px;
height: 62px;
left: 798px;
top: 5210px;

background: #1D89C8;


/* Reviewer Name */

position: absolute;
width: 234px;
height: 30px;
left: 888px;
top: 5226px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Reviews Container */

position: absolute;
width: 1620px;
height: 112px;
left: 150px;
top: 5620px;



/* Review Container */

position: absolute;
width: 374px;
height: 112px;
left: 150px;
top: 5620px;



/* Review Background */

position: absolute;
width: 374px;
height: 112px;
left: 150px;
top: 5620px;

background: #FFFFFF;
border-radius: 24px;


/* Review Text */

position: absolute;
width: 153px;
height: 48px;
left: 285px;
top: 5652px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 38px;
line-height: 48px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 40px;
height: 32px;
left: 235px;
top: 5660px;

background: #141414;


/* Review Container */

position: absolute;
width: 373px;
height: 112px;
left: 566px;
top: 5620px;



/* Review Background */

position: absolute;
width: 373px;
height: 112px;
left: 566px;
top: 5620px;

background: #FFFFFF;
border-radius: 24px;


/* Review Text */

position: absolute;
width: 162px;
height: 48px;
left: 694px;
top: 5652px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 38px;
line-height: 48px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 34px;
height: 34px;
left: 650px;
top: 5659px;

background: #141414;


/* Review Container */

position: absolute;
width: 373px;
height: 112px;
left: 1397px;
top: 5620px;



/* Review Background */

position: absolute;
width: 373px;
height: 112px;
left: 1397px;
top: 5620px;

background: #FFFFFF;
border-radius: 24px;


/* Review Text */

position: absolute;
width: 198px;
height: 48px;
left: 1507px;
top: 5652px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 38px;
line-height: 48px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 33px;
height: 34px;
left: 1464px;
top: 5659px;

background: #141414;


/* Review Container */

position: absolute;
width: 374px;
height: 112px;
left: 981px;
top: 5620px;



/* Review Background */

position: absolute;
width: 374px;
height: 112px;
left: 981px;
top: 5620px;

background: #FFFFFF;
border-radius: 24px;


/* Review Text */

position: absolute;
width: 165px;
height: 48px;
left: 1108px;
top: 5652px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 38px;
line-height: 48px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 36px;
height: 30px;
left: 1062px;
top: 5661px;

background: #141414;


/* Signature Section */

position: absolute;
width: 1835px;
height: 1010px;
left: 150px;
top: 3721px;



/* Signature Image Container */

position: absolute;
width: 1835px;
height: 680px;
left: 150px;
top: 4051px;



/* Signature Image 03 */

position: absolute;
width: 727px;
height: 680px;
left: 1258px;
top: 4051px;

background: linear-gradient(180deg, rgba(255, 255, 255, 0) 61.95%, rgba(255, 255, 255, 0.43) 100%), #1D89C8;
border-radius: 32px;


/* Signature Image */

position: absolute;
width: 512px;
height: 680px;
left: 150px;
top: 4051px;



/* Signature Image 01 */

position: absolute;
width: 512px;
height: 680px;
left: 150px;
top: 4051px;

background: linear-gradient(180deg, rgba(255, 255, 255, 0) 61.95%, rgba(255, 255, 255, 0.43) 100%), #1D89C8;
border-radius: 32px;


/* Signature Description Container */

position: absolute;
width: 448px;
height: 211px;
left: 182px;
top: 4083px;



/* Signature Background */

position: absolute;
width: 448px;
height: 211px;
left: 182px;
top: 4083px;

background: #FFFFFF;
border-radius: 20px;


/* Signature Description */

position: absolute;
width: 369px;
height: 76px;
left: 206px;
top: 4194px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 38px;
/* or 158% */

color: #141414;



/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 206px;
top: 4107px;

background: #A3F364;
border-radius: 9999px;


/* Vector */

width: 21.98px;
height: 21px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Signature Title */

position: absolute;
width: 203px;
height: 23px;
left: 403px;
top: 4123px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */
text-align: right;

color: #9C9C9C;



/* Signature Image */

position: absolute;
width: 512px;
height: 680px;
left: 704px;
top: 4051px;



/* Signature Image 02 */

position: absolute;
width: 512px;
height: 680px;
left: 704px;
top: 4051px;

background: linear-gradient(180deg, rgba(255, 255, 255, 0) 61.95%, rgba(255, 255, 255, 0.43) 100%), #1D89C8;
border-radius: 32px;


/* Signature Description Container */

position: absolute;
width: 448px;
height: 274px;
left: 736px;
top: 4083px;



/* Signature Background */

position: absolute;
width: 448px;
height: 274px;
left: 736px;
top: 4083px;

background: #FFFFFF;
border-radius: 20px;


/* Signature Description */

position: absolute;
width: 385px;
height: 76px;
left: 760px;
top: 4194px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 38px;
/* or 158% */

color: #141414;



/* Divider */

position: absolute;
width: 400px;
height: 0px;
left: 760px;
top: 4290px;

border: 1px solid #CFCFCF;


/* Signature Description */

position: absolute;
width: 336px;
height: 23px;
left: 760px;
top: 4310px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #9C9C9C;



/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 760px;
top: 4107px;

background: #A3F364;
border-radius: 9999px;


/* Vector */

width: 21.98px;
height: 21px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Signature Title */

position: absolute;
width: 190px;
height: 23px;
left: 970px;
top: 4123px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */
text-align: right;

color: #9C9C9C;



/* View Details Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 448px;
height: 58px;
left: 736px;
top: 4641px;

background: #141414;
border-radius: 9999px;


/* View Details Text */

margin: 0 auto;
width: 105px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

margin: 0 auto;
width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Signature Container */

position: absolute;
width: 1611px;
height: 230px;
left: 150px;
top: 3721px;



/* Signature Title */

position: absolute;
width: 297px;
height: 40px;
left: 150px;
top: 3789px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 32px;
line-height: 40px;

color: #141414;



/* Signature Content Container */

position: absolute;
width: 880px;
height: 230px;
left: 881px;
top: 3721px;



/* Signature Description */

position: absolute;
width: 880px;
height: 176px;
left: 881px;
top: 3775px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 62px;
line-height: 88px;
/* or 142% */

color: #141414;



/* Feature Container */

position: absolute;
width: 275px;
height: 30px;
left: 881px;
top: 3721px;



/* Feature Text */

position: absolute;
width: 249px;
height: 30px;
left: 907px;
top: 3721px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Vector */

position: absolute;
width: 10px;
height: 10px;
left: 881px;
top: 3731px;

background: #1D89C8;


/* Access Section */

position: absolute;
width: 1801px;
height: 754px;
left: 60px;
top: 2787px;



/* Access Background */

position: absolute;
width: 1801px;
height: 754px;
left: 60px;
top: 2787px;

background: #FFFFFF;
border-radius: 42px;


/* Access Content Container */

position: absolute;
width: 1620px;
height: 230px;
left: 150px;
top: 2887px;



/* Access Description Container */

position: absolute;
width: 395px;
height: 114px;
left: 881px;
top: 2955px;



/* Access Title */

position: absolute;
width: 190px;
height: 30px;
left: 881px;
top: 2955px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Access Description */

position: absolute;
width: 395px;
height: 60px;
left: 881px;
top: 3009px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 30px;
/* or 167% */

color: #9C9C9C;



/* Button Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 214px;
height: 58px;
left: 1556px;
top: 2955px;

background: #141414;
border-radius: 9999px;


/* Button Text */

width: 132px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Access Image Container */

position: absolute;
width: 400px;
height: 230px;
left: 150px;
top: 2887px;



/* Access Image Description */

position: absolute;
width: 400px;
height: 176px;
left: 150px;
top: 2941px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 62px;
line-height: 88px;
/* or 142% */

color: #141414;



/* Feature Container */

position: absolute;
width: 189px;
height: 30px;
left: 150px;
top: 2887px;



/* Feature Text */

position: absolute;
width: 163px;
height: 30px;
left: 176px;
top: 2887px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Vector */

position: absolute;
width: 10px;
height: 10px;
left: 150px;
top: 2897px;

background: #1D89C8;


/* Access Container */

position: absolute;
width: 1620px;
height: 224px;
left: 150px;
top: 3217px;



/* Access Content Container */

position: absolute;
width: 1616px;
height: 172px;
left: 150px;
top: 3269px;



/* Vector */

position: absolute;
width: 26px;
height: 26px;
left: 1740px;
top: 3269px;

background: #141414;


/* Access Description Container */

position: absolute;
width: 638px;
height: 172px;
left: 734px;
top: 3269px;



/* Access Description */

position: absolute;
width: 638px;
height: 124px;
left: 734px;
top: 3317px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 42px;
line-height: 62px;
/* or 148% */

color: #141414;



/* Access Title */

position: absolute;
width: 194px;
height: 30px;
left: 734px;
top: 3269px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #9C9C9C;



/* Stat Container */

position: absolute;
width: 188px;
height: 107px;
left: 150px;
top: 3269px;



/* Stat Description */

position: absolute;
width: 188px;
height: 30px;
left: 150px;
top: 3346px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #9C9C9C;



/* Stat Value */

position: absolute;
width: 59px;
height: 30px;
left: 227px;
top: 3282px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 150px;
top: 3269px;

background: #A3F364;
border-radius: 9999px;


/* Vector */

width: 20px;
height: 20px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Divider */

position: absolute;
width: 1620px;
height: 0px;
left: 150px;
top: 3217px;

border: 1px solid #CFCFCF;


/* Why Section */

position: absolute;
width: 1620px;
height: 871px;
left: 150px;
top: 1736px;



/* Standards Container */

position: absolute;
width: 374px;
height: 249px;
left: 150px;
top: 2012px;



/* Button Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: space-between;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 374px;
height: 58px;
left: 150px;
top: 2203px;

background: #141414;
border-radius: 9999px;


/* Button Text */

margin: 0 auto;
width: 114px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

margin: 0 auto;
width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Standards Title */

position: absolute;
width: 264px;
height: 40px;
left: 150px;
top: 2012px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 32px;
line-height: 40px;

color: #141414;



/* Why Title Container */

position: absolute;
width: 1620px;
height: 176px;
left: 150px;
top: 1736px;



/* Feature Container */

position: absolute;
width: 156px;
height: 30px;
left: 1614px;
top: 1750px;



/* Feature Text */

position: absolute;
width: 130px;
height: 30px;
left: 1640px;
top: 1750px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Vector */

position: absolute;
width: 10px;
height: 10px;
left: 1614px;
top: 1760px;

background: #1D89C8;


/* Why Title */

position: absolute;
width: 841px;
height: 176px;
left: 150px;
top: 1736px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 62px;
line-height: 88px;
/* or 142% */

color: #141414;



/* Why Container */

position: absolute;
width: 1108px;
height: 595px;
left: 662px;
top: 2012px;



/* Stats Container */

position: absolute;
width: 1094px;
height: 91px;
left: 662px;
top: 2516px;



/* Stat Container */

position: absolute;
width: 425px;
height: 91px;
left: 662px;
top: 2516px;



/* Stat Value */

position: absolute;
width: 190px;
height: 91px;
left: 662px;
top: 2516px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 72px;
line-height: 91px;
/* identical to box height */

color: #141414;



/* Stat Description */

position: absolute;
width: 193px;
height: 76px;
left: 894px;
top: 2524px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 38px;
/* or 158% */

color: #141414;



/* Stat Container */

position: absolute;
width: 390px;
height: 91px;
left: 1366px;
top: 2516px;



/* Stat Value */

position: absolute;
width: 190px;
height: 91px;
left: 1366px;
top: 2516px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 72px;
line-height: 91px;
/* identical to box height */

color: #141414;



/* Stat Description */

position: absolute;
width: 158px;
height: 76px;
left: 1598px;
top: 2524px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 38px;
/* or 158% */

color: #141414;



/* Divider */

position: absolute;
width: 1107px;
height: 0px;
left: 663px;
top: 2124px;

border: 1px solid #CFCFCF;


/* Why Text Container */

position: absolute;
width: 1108px;
height: 60px;
left: 662px;
top: 2012px;



/* Why Description */

position: absolute;
width: 394px;
height: 60px;
left: 1084px;
top: 2012px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 30px;
/* or 167% */

color: #9C9C9C;



/* Feature Container */

position: absolute;
width: 262px;
height: 55px;
left: 662px;
top: 2012px;



/* Feature Text */

position: absolute;
width: 185px;
height: 30px;
left: 739px;
top: 2025px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 662px;
top: 2012px;

background: #A3F364;
border-radius: 9999px;


/* Vector */

width: 20px;
height: 20px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Learn More Container */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 10px;

position: absolute;
width: 119px;
height: 23px;
left: 1651px;
top: 2012px;



/* Learn More Text */

width: 96px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Why Content Container */

position: absolute;
width: 1108px;
height: 240px;
left: 662px;
top: 2176px;



/* Feature Container */

position: absolute;
width: 282px;
height: 55px;
left: 662px;
top: 2176px;



/* Feature Text */

position: absolute;
width: 205px;
height: 30px;
left: 739px;
top: 2189px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;



/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

position: absolute;
width: 55px;
height: 55px;
left: 662px;
top: 2176px;

background: #A3F364;
border-radius: 9999px;


/* Vector */

width: 19.89px;
height: 19.9px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* View Details Container */

position: absolute;
width: 318px;
height: 49px;
left: 663px;
top: 2367px;



/* Divider */

position: absolute;
width: 318px;
height: 0px;
left: 663px;
top: 2367px;

border: 1px solid #CFCFCF;


/* View Details Text */

position: absolute;
width: 105px;
height: 23px;
left: 663px;
top: 2393px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 13px;
height: 13px;
left: 968px;
top: 2398px;

background: #141414;


/* Why Image Container */

position: absolute;
width: 692px;
height: 240px;
left: 1078px;
top: 2176px;



/* Why Image */

position: absolute;
width: 692px;
height: 240px;
left: 1078px;
top: 2176px;

background: linear-gradient(180deg, rgba(255, 255, 255, 0) 61.95%, rgba(255, 255, 255, 0.43) 100%), #1D89C8;
border-radius: 32px;


/* Feature Container */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 16px 22px;
gap: 10px;

position: absolute;
width: 194px;
height: 55px;
left: 1552px;
top: 2200px;

background: #FFFFFF;
border-radius: 9999px;


/* Vector */

width: 20px;
height: 18px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Feature Text */

width: 120px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;


/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Hero Section */

position: absolute;
width: 1920px;
height: 1388px;
left: 0px;
top: 168px;



/* Brand Description Container */

position: absolute;
width: 1515px;
height: 186px;
left: 150px;
top: 1370px;



/* Button Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 206px;
height: 58px;
left: 150px;
top: 1380px;

background: #141414;
border-radius: 9999px;


/* Button Text */

width: 124px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Brand Description */

position: absolute;
width: 1000px;
height: 186px;
left: 665px;
top: 1370px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 42px;
line-height: 62px;
/* or 148% */

color: #141414;



/* Hero Container */

position: absolute;
width: 1920px;
height: 1130px;
left: 0px;
top: 168px;



/* Hero Image */

position: absolute;
width: 1920px;
height: 1130px;
left: 0px;
top: 168px;

background: url(michael-brown-bZZ-YKRvRF0-unsplash.jpg), linear-gradient(180deg, rgba(255, 255, 255, 0) 61.95%, rgba(255, 255, 255, 0.43) 100%), linear-gradient(180deg, rgba(29, 137, 200, 0) 0%, rgba(29, 137, 200, 0.82) 100%);


/* Hero Text Container */

position: absolute;
width: 1001px;
height: 337px;
left: calc(50% - 1001px/2 + 0.5px);
top: 268px;



/* Feature Container */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 14px 28px;
gap: 16px;

position: absolute;
width: 228px;
height: 58px;
left: 847px;
top: 268px;

background: #FFFFFF;
border-radius: 9999px;


/* Vector */

width: 10px;
height: 10px;

background: #1D89C8;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Feature Text */

width: 146px;
height: 30px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 24px;
line-height: 30px;

color: #141414;


/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Hero Title */

position: absolute;
width: 1001px;
height: 200px;
left: 460px;
top: 358px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 72px;
line-height: 100px;
/* or 139% */
text-align: center;

color: #141414;



/* Hero Description */

position: absolute;
width: 604px;
height: 23px;
left: 659px;
top: 582px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 400;
font-size: 18px;
line-height: 23px;
/* identical to box height */
text-align: center;

color: #141414;



/* Feature Container */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 16px 22px;
gap: 10px;

position: absolute;
width: 233px;
height: 55px;
left: 1501px;
top: 602px;

background: #FFFFFF;
border-radius: 9999px;


/* Vector */

width: 22px;
height: 18px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Feature Text */

width: 157px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;


/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Feature Container */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 16px 22px;
gap: 10px;

position: absolute;
width: 214px;
height: 55px;
left: 171px;
top: 482px;

background: #FFFFFF;
border-radius: 9999px;


/* Vector */

width: 20px;
height: 18px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Feature Text */

width: 140px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;


/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Form Container */

position: absolute;
width: 1620px;
height: 102px;
left: 150px;
top: 1144px;



/* Form Background */

position: absolute;
width: 1620px;
height: 102px;
left: 150px;
top: 1144px;

background: #FFFFFF;
border-radius: 9999px;


/* Button Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 191px;
height: 58px;
left: 1557px;
top: 1166px;

background: #141414;
border-radius: 9999px;


/* Button Text */

width: 109px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Input Container */

position: absolute;
width: 323px;
height: 58px;
left: 519px;
top: 1166px;



/* Input Field */

position: absolute;
width: 323px;
height: 58px;
left: 519px;
top: 1166px;

background: #F7F6F6;
border-radius: 9999px;


/* Input Label */

position: absolute;
width: 121px;
height: 23px;
left: 571px;
top: 1183px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 20px;
height: 16px;
left: 541px;
top: 1187px;

background: #141414;


/* Input Container */

position: absolute;
width: 323px;
height: 58px;
left: 865px;
top: 1166px;



/* Input Field */

position: absolute;
width: 323px;
height: 58px;
left: 865px;
top: 1166px;

background: #F7F6F6;
border-radius: 9999px;


/* Input Label */

position: absolute;
width: 128px;
height: 23px;
left: 915px;
top: 1183px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 18px;
height: 18px;
left: 887px;
top: 1186px;

background: #141414;


/* Input Container */

position: absolute;
width: 324px;
height: 58px;
left: 1211px;
top: 1166px;



/* Input Field */

position: absolute;
width: 324px;
height: 58px;
left: 1211px;
top: 1166px;

background: #F7F6F6;
border-radius: 9999px;


/* Input Label */

position: absolute;
width: 136px;
height: 23px;
left: 1263px;
top: 1183px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 20px;
height: 18px;
left: 1233px;
top: 1186px;

background: #141414;


/* Vector */

position: absolute;
width: 12px;
height: 7.4px;
left: 1501px;
top: 1191px;

background: #141414;


/* Input Container */

position: absolute;
width: 324px;
height: 58px;
left: 172px;
top: 1166px;



/* Input Field */

position: absolute;
width: 324px;
height: 58px;
left: 172px;
top: 1166px;

background: #F7F6F6;
border-radius: 9999px;


/* Input Label */

position: absolute;
width: 93px;
height: 23px;
left: 224px;
top: 1183px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 20px;
height: 20px;
left: 194px;
top: 1185px;

background: #141414;


/* Navbar Section */

position: absolute;
width: 1620px;
height: 64px;
left: 150px;
top: 52px;



/* Logo Container */

position: absolute;
width: 169px;
height: 48.78px;
left: calc(50% - 169px/2 + 0.5px);
top: 60px;



/* Logo Text */

position: absolute;
width: 118px;
height: 48px;
left: 927px;
top: 60px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 38px;
line-height: 48px;
/* identical to box height */

color: #141414;



/* Vector */

position: absolute;
width: 41px;
height: 40.79px;
left: 876px;
top: 67.99px;

background: #1D89C8;


/* Contact Info */

position: absolute;
width: 211px;
height: 64px;
left: 1276px;
top: 52px;



/* Contact Email */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 10px;

position: absolute;
width: 211px;
height: 23px;
left: 1276px;
top: 52px;



/* Vector */

width: 20px;
height: 16px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Contact Email Text */

width: 181px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;


/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Contact Number */

/* Auto layout */
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 10px;

position: absolute;
width: 156px;
height: 23px;
left: 1276px;
top: 93px;



/* Vector */

width: 18px;
height: 18px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Contact Number Text */

width: 128px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;


/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Navbar Links */

position: absolute;
width: 385px;
height: 64px;
left: 150px;
top: 52px;



/* Navbar Link */

position: absolute;
width: 53px;
height: 23px;
left: 150px;
top: 52px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Navbar Link */

position: absolute;
width: 107px;
height: 23px;
left: 150px;
top: 93px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Navbar Link */

position: absolute;
width: 51px;
height: 23px;
left: 299px;
top: 52px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Navbar Link */

position: absolute;
width: 72px;
height: 23px;
left: 299px;
top: 93px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Navbar Link */

position: absolute;
width: 99px;
height: 23px;
left: 413px;
top: 93px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Brand Name */

position: absolute;
width: 122px;
height: 23px;
left: 413px;
top: 52px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #141414;



/* Button Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 8px 8px 8px 22px;
gap: 10px;

position: absolute;
width: 221px;
height: 58px;
left: 1549px;
top: 55px;

background: #141414;
border-radius: 9999px;


/* Button Text */

width: 139px;
height: 23px;

font-family: 'Plus Jakarta Sans';
font-style: normal;
font-weight: 500;
font-size: 18px;
line-height: 23px;
/* identical to box height */

color: #FFFFFF;


/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;


/* Icon Container */

/* Auto layout */
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0px;

width: 42px;
height: 42px;

background: #FFFFFF;
border-radius: 9999px;

/* Inside auto layout */
flex: none;
order: 1;
flex-grow: 0;


/* Vector */

width: 13px;
height: 13px;

background: #141414;

/* Inside auto layout */
flex: none;
order: 0;
flex-grow: 0;
```

