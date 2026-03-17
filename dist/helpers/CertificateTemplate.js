"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CertificateTemplate = void 0;
class CertificateTemplate {
    static generateHTML(name, mfName, certificateNumber, issueDate, associateMfName, signature, associateSignature) {
        return `
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Team Psychological Safety Certificate</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, Helvetica, sans-serif;

        }

        .certificate {
            max-width: 1122px;
            margin: 24px auto;
            background: #fff;
            position: relative;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
            border: 1px solid #e5e8ee;
            overflow: hidden;

        }


        /* .certificate::after {
            background-image: url("https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757400497008.png");
            background-size: 100% 100%;
            position: absolute;
            content: '';
            top: -41px;
            right: -203px;
            bottom: 0;
            z-index: 1024;
            width: 100%;    
            height: 100%;
        } */



        .inner {
            position: relative;
            padding: 25px;
            border: 1px solid #cfcfcf;

            background-image: url("https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757411135064.png");
            background-size: auto;
            background-position-x: right;
            background-repeat: no-repeat;
        }

        .header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 16px;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .dots {
            display: flex;
            gap: 6px;
            align-items: center;
        }

        .dot {
            border-radius: 50%;
        }

        .dot1 {
            width: 14px;
            height: 14px;
            background: #06c1c8;
        }

        .dot2 {
            width: 18px;
            height: 18px;
            background: #5cd1ff;
        }

        .dot3 {
            width: 14px;
            height: 14px;
            background: #7a5cff;
        }

        .dot4 {
            width: 18px;
            height: 18px;
            background: #00c38a;
        }

        .team-name {
            font-weight: 700;
            letter-spacing: .5px;
            color: #1e2a3a;
        }

        .tagline {
            font-size: 11px;
            color: #8793a2;
        }

        .date {
            text-align: right;
            color: #0b2b3e;
        }

        .date div:first-child,
        .date div:last-child {
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0;
            margin-bottom: 3px;
            color: white;
        }


        .evidence {
            font-size: 20px;
            letter-spacing: .6px;
            color: #000;
            margin-top: 8px;
            font-weight: 500;
            width: fit-content;
        }

        .name {
            font-size: 54px;
            font-weight: 700;
            line-height: 1.05;
            margin-top: 34px;
            background: linear-gradient(95.68deg, #5FCFC3 1.62%, #275ED2 50.81%, #265AD3 98.14%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            color: transparent;
        }


        .subline {
            font-size: 16px;
            color: #000;
            letter-spacing: 0;
            margin-top: 34px;
            font-weight: 500;
            width: 100%;
            max-width: 520px;
        }

        .title {
            margin-top: 12px;
            font-weight: 800;
            color: #0b1e31;
            letter-spacing: 1px;
            line-height: 1.25;
            font-size: 26px;
            width: 100%;
            max-width: 500px;
        }

        .signatures {
            display: flex;
            gap: 48px;
            align-items: flex-end;
            flex-wrap: wrap;
            margin-top: 35px;
            max-width: 550px;
            justify-content: space-around;
        }

        .sign-line {
            height: 40px;
            background: repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(0, 0, 0, .03) 8px, rgba(0, 0, 0, .03) 10px);
        }

        .sign-name,
        .sign-role {
            margin-top: 8px;
            font-size: 12px;
            color: #000;
            font-weight: 500;
            text-align: center;
        }



        .partner {
            display: flex;
            align-items: center;
            gap: 14px;
            flex-wrap: wrap;
            margin-top: 38px;
        }

        .partner-logo {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: #eaeef5;
        }

        .partner-text {
            font-size: 12px;
            color: #354454;
            font-weight: 700;
        }



        .cce {
            font-size: 12px;
            text-align: center;
        }

        .cce div {
            font-size: 10px;
            color: #5d6b7a;
        }

        .badge {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            background: #e8f6ff;
            border: 3px solid #bde2ff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            text-align: center;
            padding: 6px;
        }


        .right-panel img {
            width: 100%;
        }

        .inner-second {
            border: 1px solid #000;
            padding: 20px;
        }

        .logo img {
            width: 100%;
            height: 100%;
            max-width: 212px;
        }

        .partner_logo img {
            height: 60px;
        }

        .signature img {
            width: 90px;
        }

        .signature {
            text-align: center;
        }

        .partner_logo {
            max-width: 550px;
            text-align: center;
            margin-top: 20px;
        }

        .copy-rright p {
            margin-bottom: 0;
            font-size: 11px;
        }

        .company-logo img {
            height: 80px;
        }

        .companies_name {
            display: flex;
            align-items: center;
            gap: 15px;
            position: absolute;
            bottom: 35px;
            right: 100px;
        }
    </style>
</head>
<body>
    <div class="certificate">
        <div class="right-panel">
            <!-- <img src="" /> -->
        </div>
        <div class="inner">
            <div class="inner-second">
                <div class="header">
                    <div class="logo">

                        <img src="https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757401090519.png"
                            alt="">
                    </div>
                    <div class="date">
                        <div>${issueDate}</div>
                        <div>CERTIFICATE NUMBER ${certificateNumber}</div>
                    </div>
                </div>
                <div class="evidence">THIS EVIDENCES THAT</div>
                <div class="name">${name}</div>
                <div class="subline">HAS FULFILLED ALL THE REQUIREMENTS TO BE RECOGNIZED AS</div>
                <div class="title">TEAM PSYCHOLOGICAL SAFETY CERTIFIED PRACTITIONER</div>
                <div class="signatures">
                    <div class="signature">
                        <img src="${signature}"
                            alt="">
                        <div class="sign-name">${mfName}</div>
                        <div class="sign-role">MASTER FACILITATOR</div>
                    </div>
                    ${associateMfName
            ? `
                    <div class="signature">
                        <img src="src="${associateSignature}"
                            alt="">
                        <div class="sign-name">${associateMfName}</div>
                        <div class="sign-role">ASSOCIATE MASTER FACILITATOR</div>
                    </div>
                    `
            : ""}
                    <div class="signature">
                        <img src="https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757407693345.png"
                            alt="">
                        <div class="sign-name">PETER CAUWELIER, PhD</div>
                        <div class="sign-role">TEAM.AS.ONE</div>
                    </div>
                </div>
                <div class="partner_logo">
                    <img src="https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757408089153.png"
                        alt="">
                </div>
                <div class="copy-rright">
                    <p>This program represents 28 training hours and is recognized by ICF earning the certificate holder
                        28 ICF CCE: 16 CC and 12 RD
                    </p>
                </div>
                <div class="companies_name">
                    <div class="company-logo">
                        <img src="https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757409079183.png"
                            alt="">
                    </div>
                    <div class="company-logo">
                        <img src="https://rexpn.s3.eu-north-1.amazonaws.com/rexpn/sulcus/category/image_1757408999485.png"
                            alt="">
                    </div>
                

                </div>
            </div>
        </div>
    </div>
</body>
</html>`;
    }
}
exports.CertificateTemplate = CertificateTemplate;
exports.default = CertificateTemplate;
