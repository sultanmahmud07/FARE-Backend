"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceMail = void 0;
const InvoiceMail = () => ` <!DOCTYPE html>
      html>
      head>
         <meta charset="utf-8" />
         <link rel="stylesheet" href="globals.css" />
         <link rel="stylesheet" href="styleguide.css" />
         <link rel="stylesheet" href="style.css" />
         <style>
             .invoice-format {
                 background-color: #f3fdfd;
                 display: flex;
                 flex-direction: row;
                 justify-content: center;
                 width: 100%;
             }
             .invoice-format .invoice-format-st {
                 background-color: #f3fdfd;
                 position: relative;
             }
             .invoice-format .overlap {
                 position: absolute;
                 width: 1123px;
                 height: 160px;
                 top: 50px;
                 left: 0;
             }
             .invoice-format .rectangle {
                 position: absolute;
                 width: 1123px;
                 height: 136px;
                 top: 0;
                 left: 0;
                 background-color: #23bcec;
             }
             .invoice-format .img {
                 position: absolute;
                 width: 143px;
                 height: 60px;
                 top: 36px;
                 left: 920px;
             }
             .invoice-format .text-wrapper {
                 position: absolute;
                 width: 539px;
                 top: 31px;
                 left: 58px;
                 font-family: "Alegreya Sans SC-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 64px;
                 letter-spacing: 1.41px;
                 line-height: 24px;
             }
             .invoice-format .div {
                 position: absolute;
                 width: 222px;
                 height: 56px;
                 top: 104px;
                 left: 60px;
                 background-color: #d3473e;
                 border-radius: 10px;
             }
             .invoice-format .text-wrapper-2 {
                 position: absolute;
                 top: 119px;
                 left: 92px;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 color: #ffffff;
                 font-size: 36px;
                 letter-spacing: 0.79px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .overlap-group {
                 position: absolute;
                 width: 1023px;
                 height: 47px;
                 top: 660px;
                 left: 50px;
                 background-color: #f2f2f2;
             }
             .invoice-format .text-wrapper-3 {
                 position: absolute;
                 top: 11px;
                 left: 10px;
                 font-family: "Alegreya Sans SC-Bold", Helvetica;
                 font-weight: 700;
                 color: #333333;
                 font-size: 24px;
                 letter-spacing: 0.53px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .rectangle-2 {
                 position: absolute;
                 width: 1023px;
                 height: 1px;
                 top: 0;
                 left: 0;
                 background-color: #c9c9c9;
             }
             .invoice-format .rectangle-3 {
                 position: absolute;
                 width: 1023px;
                 height: 1px;
                 top: 46px;
                 left: 0;
                 background-color: #c9c9c9;
             }
             .invoice-format .overlap-2 {
                 position: absolute;
                 width: 1023px;
                 height: 47px;
                 top: 353px;
                 left: 50px;
                 background-color: #f2f2f2;
             }
             .invoice-format .overlap-3 {
                 position: absolute;
                 width: 1023px;
                 height: 126px;
                 top: 838px;
                 left: 50px;
                 background-color: #ffffff;
             }
             .invoice-format .text-wrapper-4 {
                 position: absolute;
                 top: 79px;
                 left: 887px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 500;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .overlap-4 {
                 position: absolute;
                 width: 1023px;
                 height: 46px;
                 top: 0;
                 left: 0;
                 background-color: #f2f2f2;
                 border-radius: 3px 3px 0px 0px;
             }
             .invoice-format .text-wrapper-5 {
                 position: absolute;
                 top: 10px;
                 left: 15px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-6 {
                 position: absolute;
                 top: 10px;
                 left: 490px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-7 {
                 position: absolute;
                 top: 10px;
                 left: 895px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .hotel-studio {
                 position: absolute;
                 top: 73px;
                 left: 16px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 500;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .group {
                 position: absolute;
                 width: 169px;
                 height: 24px;
                 top: 74px;
                 left: 428px;
             }
             .invoice-format .overlap-5 {
                 position: relative;
                 width: 167px;
                 height: 24px;
             }
             .invoice-format .text-wrapper-8 {
                 position: absolute;
                 top: 0;
                 left: 0;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 500;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .frame {
                 position: absolute;
                 width: 24px;
                 height: 24px;
                 top: 0;
                 left: 76px;
             }
             .invoice-format .rectangle-4 {
                 position: absolute;
                 width: 1023px;
                 height: 1px;
                 top: 125px;
                 left: 0;
                 background-color: #d9d9d9;
             }
             .invoice-format .overlap-6 {
                 position: absolute;
                 width: 1023px;
                 height: 172px;
                 top: 1264px;
                 left: 50px;
                 background-color: #ffffff;
             }
             .invoice-format .text-wrapper-9 {
                 position: absolute;
                 top: 10px;
                 left: 345px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-10 {
                 left: 591px;
                 position: absolute;
                 top: 10px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-11 {
                 position: absolute;
                 top: 10px;
                 left: 894px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .overlap-7 {
                 position: absolute;
                 width: 1023px;
                 height: 46px;
                 top: 126px;
                 left: 0;
                 background-color: #f2f2f2;
                 border-radius: 3px 3px 0px 0px;
             }
             .invoice-format .text-wrapper-12 {
                 top: 10px;
                 left: 886px;
                 color: #000000;
                 position: absolute;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .div-wrapper {
                 position: absolute;
                 width: 65px;
                 height: 24px;
                 top: 74px;
                 left: 480px;
             }
             .invoice-format .text-wrapper-13 {
                 top: 983px;
                 left: 937px;
                 color: #000000;
                 position: absolute;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-14 {
                 top: 1023px;
                 left: 937px;
                 color: #000000;
                 position: absolute;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-15 {
                 top: 1079px;
                 left: 937px;
                 color: #d3473f;
                 position: absolute;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .overlap-8 {
                 position: absolute;
                 width: 1023px;
                 height: 46px;
                 top: 1114px;
                 left: 50px;
                 background-color: #f2f2f2;
                 border-radius: 3px 3px 0px 0px;
             }
             .invoice-format .overlap-wrapper {
                 position: absolute;
                 width: 140px;
                 height: 34px;
                 top: 6px;
                 left: 831px;
             }
             .invoice-format .overlap-9 {
                 position: relative;
                 width: 138px;
                 height: 34px;
                 background-color: #ffffff;
             }
             .invoice-format .PDF-print {
                 position: absolute;
                 top: 5px;
                 left: 28px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 400;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .span {
                 font-weight: 500;
                 letter-spacing: 0.06px;
             }
             .invoice-format .text-wrapper-16 {
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 letter-spacing: 0.06px;
             }
             .invoice-format .overlap-group-wrapper {
                 position: absolute;
                 width: 140px;
                 height: 34px;
                 top: 6px;
                 left: 681px;
             }
             .invoice-format .download {
                 position: absolute;
                 top: 5px;
                 left: 20px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 500;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .group-2 {
                 position: absolute;
                 width: 320px;
                 height: 58px;
                 top: 240px;
                 left: 755px;
             }
             .invoice-format .overlap-group-2 {
                 position: relative;
                 width: 318px;
                 height: 58px;
                 background-color: #ffffff;
                 border-radius: 3px;
                 box-shadow: 0px 0px 4px #00000040;
             }
             .invoice-format .rectangle-5 {
                 position: absolute;
                 width: 128px;
                 height: 58px;
                 top: 0;
                 left: 0;
                 background-color: #f2f2f2;
                 border-radius: 3px 0px 0px 3px;
             }
             .invoice-format .INVOICE-invoice {
                 position: absolute;
                 top: 2px;
                 left: 12px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 400;
                 color: transparent;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 27px;
             }
             .invoice-format .text-wrapper-17 {
                 font-weight: 500;
                 color: #333333;
                 letter-spacing: 0.06px;
             }
             .invoice-format .text-wrapper-18 {
                 font-weight: 500;
                 color: #000000;
                 letter-spacing: 0.06px;
             }
             .invoice-format .text-wrapper-19 {
                 font-weight: 500;
                 color: #a6a6a6;
                 letter-spacing: 0.06px;
             }
             .invoice-format .text-wrapper-20 {
                 font-family: "Outfit-Regular", Helvetica;
                 color: #333333;
                 letter-spacing: 0.06px;
             }
             .invoice-format .subtotal {
                 position: absolute;
                 top: 983px;
                 left: 788px;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .discount {
                 position: absolute;
                 top: 1023px;
                 left: 788px;
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .total-DUE-amount {
                 position: absolute;
                 top: 1079px;
                 left: 710px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #d3473f;
                 font-size: 16px;
                 text-align: right;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .rectangle-6 {
                 position: absolute;
                 width: 1023px;
                 height: 1px;
                 top: 1069px;
                 left: 50px;
                 background-color: #d9d9d9;
             }
             .invoice-format .p {
                 position: absolute;
                 top: 1665px;
                 left: 57px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #0698ea;
                 font-size: 18px;
                 letter-spacing: 0.4px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-21 {
                 position: absolute;
                 top: 1209px;
                 left: 50px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 24px;
                 letter-spacing: 0.53px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .check-out-JUN {
                 position: absolute;
                 top: 297px;
                 left: 68px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 400;
                 color: transparent;
                 font-size: 16px;
                 line-height: 30px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-22 {
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 color: #a6a6a6;
                 letter-spacing: 0.06px;
             }
             .invoice-format .text-wrapper-23 {
                 font-family: "Outfit-SemiBold", Helvetica;
                 font-weight: 600;
                 color: #333333;
                 letter-spacing: 0.06px;
             }
             .invoice-format .text-wrapper-24 {
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #333333;
                 font-size: 20px;
                 letter-spacing: 0.18px;
             }
             .invoice-format .check-in-JUN {
                 position: absolute;
                 top: 253px;
                 left: 68px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 400;
                 color: transparent;
                 font-size: 16px;
                 line-height: 30px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-25 {
                 font-family: "Outfit-Regular", Helvetica;
                 color: #a6a6a6;
                 letter-spacing: 0.06px;
             }
             .invoice-format .overlap-10 {
                 position: absolute;
                 width: 1023px;
                 height: 186px;
                 top: 1472px;
                 left: 50px;
                 border-radius: 10px;
                 border: 1px solid;
                 border-color: #d9d9d9;
             }
             .invoice-format .terms-condition {
                 position: absolute;
                 top: 14px;
                 left: 15px;
                 font-family: "Inter-Bold", Helvetica;
                 font-weight: 700;
                 color: #a6a6a6;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: normal;
                 white-space: nowrap;
             }
             .invoice-format .if-the-guest-takes {
                 position: absolute;
                 width: 1007px;
                 top: 54px;
                 left: 15px;
                 font-family: "Inter-Medium", Helvetica;
                 font-weight: 500;
                 color: #333333;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: normal;
             }
             .invoice-format .rectangle-7 {
                 position: absolute;
                 width: 1023px;
                 height: 1px;
                 top: 788px;
                 left: 50px;
                 background-color: #c9c9c9;
             }
             .invoice-format .group-3 {
                 position: absolute;
                 width: 1023px;
                 height: 81px;
                 top: 707px;
                 left: 50px;
                 background-color: #ffffff;
             }
             .invoice-format .group-4 {
                 position: absolute;
                 width: 235px;
                 height: 64px;
                 top: 9px;
                 left: 9px;
             }
             .invoice-format .text-wrapper-26 {
                 left: 93px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 500;
                 position: absolute;
                 top: 0;
                 color: #a6a6a6;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-27 {
                 position: absolute;
                 top: 40px;
                 left: 0;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #333333;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .group-5 {
                 position: absolute;
                 width: 165px;
                 height: 64px;
                 top: 9px;
                 left: 328px;
             }
             .invoice-format .text-wrapper-28 {
                 position: absolute;
                 top: 0;
                 left: 50px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #a6a6a6;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .group-6 {
                 position: absolute;
                 width: 250px;
                 height: 64px;
                 top: 9px;
                 left: 577px;
             }
             .invoice-format .text-wrapper-29 {
                 position: absolute;
                 top: 0;
                 left: 102px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #a6a6a6;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .group-7 {
                 position: absolute;
                 width: 115px;
                 height: 64px;
                 top: 9px;
                 left: 911px;
             }
             .invoice-format .text-wrapper-30 {
                 position: absolute;
                 top: 40px;
                 left: 0;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #333333;
                 font-size: 16px;
                 text-align: center;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-31 {
                 left: 30px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 text-align: center;
                 position: absolute;
                 top: 0;
                 color: #a6a6a6;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .booking-ID {
                 position: absolute;
                 width: 450px;
                 top: 424px;
                 left: 50px;
                 font-family: "Outfit-Medium", Helvetica;
                 font-weight: 400;
                 color: transparent;
                 font-size: 16px;
                 line-height: 30px;
             }
             .invoice-format .text-wrapper-32 {
                 font-family: "Outfit-Regular", Helvetica;
                 color: #333333;
                 font-size: 18px;
                 letter-spacing: 0.14px;
             }
             .invoice-format .rectangle-8 {
                 position: absolute;
                 width: 328px;
                 height: 1px;
                 top: 1742px;
                 left: 50px;
                 background-color: #d9d9d9;
             }
             .invoice-format .rectangle-9 {
                 position: absolute;
                 width: 329px;
                 height: 1px;
                 top: 1742px;
                 left: 744px;
                 background-color: #d9d9d9;
             }
             .invoice-format .text-wrapper-33 {
                 position: absolute;
                 top: 1729px;
                 left: 398px;
                 font-family: "Outfit-Bold", Helvetica;
                 font-weight: 700;
                 color: #000000;
                 font-size: 18px;
                 letter-spacing: 0.4px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .text-wrapper-34 {
                 position: absolute;
                 top: 1758px;
                 left: 330px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .group-8 {
                 position: absolute;
                 width: 711px;
                 height: 24px;
                 top: 1787px;
                 left: 206px;
             }
             .invoice-format .group-9 {
                 position: absolute;
                 width: 160px;
                 height: 24px;
                 top: 0;
                 left: 181px;
             }
             .invoice-format .text-wrapper-35 {
                 position: absolute;
                 top: 0;
                 left: 34px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .img-2 {
                 top: 0;
                 left: 0;
                 position: absolute;
                 width: 24px;
                 height: 24px;
             }
             .invoice-format .group-10 {
                 position: absolute;
                 width: 165px;
                 height: 24px;
                 top: 0;
                 left: 0;
             }
             .invoice-format .group-11 {
                 position: absolute;
                 width: 172px;
                 height: 24px;
                 top: 0;
                 left: 357px;
             }
             .invoice-format .text-wrapper-36 {
                 position: absolute;
                 top: 0;
                 left: 29px;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .svg {
                 position: absolute;
                 width: 19px;
                 height: 14px;
                 top: 7px;
                 left: 0;
             }
             .invoice-format .group-12 {
                 position: absolute;
                 width: 166px;
                 height: 24px;
                 top: 0;
                 left: 545px;
             }
             .invoice-format .group-13 {
                 position: absolute;
                 width: 134px;
                 height: 24px;
                 top: 0;
                 left: 34px;
             }
             .invoice-format .text-wrapper-37 {
                 position: absolute;
                 top: 0;
                 left: 0;
                 font-family: "Outfit-Regular", Helvetica;
                 font-weight: 400;
                 color: #000000;
                 font-size: 16px;
                 letter-spacing: 0.35px;
                 line-height: 24px;
                 white-space: nowrap;
             }
             .invoice-format .frame-2 {
                 top: 1759px;
                 left: 296px;
                 position: absolute;
                 width: 24px;
                 height: 24px;
             }
         </style>
      /head>
      body>
         <div class="invoice-format">
             <div class="invoice-format-st">
                 <div class="overlap">
                     <div class="rectangle"></div>
                     <img class="img" src="https://fare.com.bd/_next/image?
      rl=%2F_next%2Fstatic%2Fmedia%2Flogo.28bea2fd.png&w=1920&q=75" />
                     <div class="text-wrapper">Booking Invoice</div>
                     <div class="div"></div>
                     <div class="text-wrapper-2">UNPAID</div>
                 </div>
                 <div class="overlap-group">
                     <div class="text-wrapper-3">Customer Details</div>
                     <div class="rectangle-2"></div>
                     <div class="rectangle-3"></div>
                 </div>
                 <div class="overlap-2">
                     <div class="text-wrapper-3">Reservation Details</div>
                     <div class="rectangle-2"></div>
                     <div class="rectangle-3"></div>
                 </div>
                 <div class="overlap-3">
                     <div class="text-wrapper-4">BDT 11,250</div>
                     <div class="overlap-4">
                         <div class="text-wrapper-5">ITEM</div>
                         <div class="text-wrapper-6">RATE</div>
                         <div class="text-wrapper-7">AMOUNT</div>
                     </div>
                     <div class="hotel-studio">HOTEL (STUDIO 23)</div>
                     <div class="group">
                         <div class="overlap-5">
                             <div class="text-wrapper-8">
                                 Room
                                 1&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1
                                 Night
                             </div>
                             <img class="frame"
                                 src="https://fare.com.bd/_next/image?
      rl=%2F_next%2Fstatic%2Fmedia%2Flogo.28bea2fd.png&w=19
                                 alt="logo" />
                         </div>
                     </div>
                     <div class="rectangle-4"></div>
                 </div>
                 <div class="overlap-6">
                     <div class="overlap-4">
                         <div class="text-wrapper-5">TRANSACTION DATE</div>
                         <div class="text-wrapper-9">GATEWAY</div>
                         <div class="text-wrapper-10">TRANSACTION ID</div>
                         <div class="text-wrapper-11">AMOUNT</div>
                     </div>
                     <div class="overlap-7">
                         <div class="text-wrapper-12">BDT 11,250</div>
                         <div class="text-wrapper-10">Balance</div>
                     </div>
                     <div class="div-wrapper">
                         <div class="text-wrapper-8">No Data</div>
                     </div>
                     <div class="rectangle-4"></div>
                 </div>
                 <div class="text-wrapper-13">BDT 11,250</div>
                 <div class="text-wrapper-14">BDT 0</div>
                 <div class="text-wrapper-15">BDT 11,250</div>
                 <div class="overlap-8">
                     <div class="overlap-wrapper">
                         <div class="overlap-9">
                             <p class="PDF-print">
                                 <span class="span">PDF</span>
                                 <span class="text-wrapper-16">&nbsp;</span>
                                 <span class="span">(</span>
                                 <span class="span">Print</span>
                                 <span class="span">)</span>
                             </p>
                         </div>
                     </div>
                     <div class="overlap-group-wrapper">
                         <div class="overlap-9">
                             <div class="download">DOWNLOAD</div>
                         </div>
                     </div>
                 </div>
                 <div class="group-2">
                     <div class="overlap-group-2">
                         <div class="rectangle-5"></div>
                         <p class="INVOICE-invoice">
                             <span class="text-wrapper-17">INVOICE #</span>
                             <span class="text-wrapper-18">&nbsp;</span>
                             <span
                                 class="text-wrapper-19">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                             <span class="text-wrapper-20">[Invoice Number]</span>
                             <span class="text-wrapper-17">Created</span>
                             <span
                                 class="text-wrapper-19">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&
      bsp;&nbsp;</span>
                             <span class="text-wrapper-20">[Date]</span>
                         </p>
                     </div>
                 </div>
                 <div class="subtotal">SUBTOTAL :</div>
                 <div class="discount">DISCOUNT :</div>
                 <div class="total-DUE-amount">TOTAL DUE AMOUNT:</div>
                 <div class="rectangle-6"></div>
                 <p class="p">
                     N.B: Refunds will be processed by Fare.com.bd within 7 working day
      eet the requirements
                     outlined in
                     the website.
                 </p>
                 <div class="text-wrapper-21">TRANSACTION</div>
                 <p class="check-out-JUN">
                     <span class="text-wrapper-19">Check-out:</span>
                     <span class="text-wrapper-22">&nbsp;&nbsp;</span>
                     <span
                         class="text-wrapper-23">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nb
      bsp;&nbsp;</span>
                     <span class="text-wrapper-24">22 JUN , 2024</span>
                 </p>
                 <p class="check-in-JUN">
                     <span class="text-wrapper-19">Check-in:</span>
                     <span class="text-wrapper-25">&nbsp;</span>
                     <span
                         class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nb
      bsp;&nbsp;&nbsp;&nbsp;
                     </span>
                     <span class="text-wrapper-24">21 JUN , 2024</span>
                 </p>
                 <div class="overlap-10">
                     <div class="terms-condition">Terms &amp; Condition Applicable</div
                     <p class="if-the-guest-takes">
                         If the guest takes anything extra like food/services which is 
      entioned in the fare.com.bd
                         package, then
                         only that specific bill will be charged by (Hotel name)<br />A
      aused by the guest will be
                         charged
                         by (Hotel name)<br />Fare.com.bd is online based booking platf
      om.bd only responsible for
                         own
                         website booking.<br />Fare.com.bd won’t be liable for any kind
      ooking.<br />Please
                         clearly see
                         the cancellation policy when you booked your stay on fare.com.
                     </p>
                 </div>
                 <div class="rectangle-7"></div>
                 <div class="group-3">
                     <div class="group-4">
                         <div class="text-wrapper-26">Name</div>
                         <div class="text-wrapper-27">ARAFAT JAMAN CHOWDHURY</div>
                     </div>
                     <div class="group-5">
                         <div class="text-wrapper-27">Dhaka Banani, Dhaka</div>
                         <div class="text-wrapper-28">Address</div>
                     </div>
                     <div class="group-6">
                         <div class="text-wrapper-27">arafatchowdhury698@gmail.com</div
                         <div class="text-wrapper-29">Email</div>
                     </div>
                     <div class="group-7">
                         <div class="text-wrapper-30">017806056388</div>
                         <div class="text-wrapper-31">Mobile</div>
                     </div>
                 </div>
                 <p class="booking-ID">
                     <span class="text-wrapper-19">Booking ID:&nbsp;&nbsp; </span>
                     <span
                         class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nb
                     </span>
                     <span class="text-wrapper-32">[00000]<br /></span>
                     <span class="text-wrapper-19">Booking Date:&nbsp;&nbsp; </span>
                     <span class="text-wrapper-17">&nbsp;</span>
                     <span
                         class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                     </span>
                     <span class="text-wrapper-32">[Booking-Date]<br /></span>
                     <span class="text-wrapper-19">Hotel Name:</span>
                     <span class="text-wrapper-25">&nbsp;&nbsp;&nbsp;&nbsp; </span>
                     <span
                         class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                     </span>
                     <span class="text-wrapper-32">[Hotel Name]<br /></span>
                     <span class="text-wrapper-19">Room Type:</span>
                     <span class="text-wrapper-25">&nbsp;&nbsp; </span>
                     <span
                         class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nb
                     </span>
                     <span class="text-wrapper-32">[Room Type]<br /></span>
                     <span class="text-wrapper-19">Number of Nights:&nbsp;&nbsp; </span
                     <span class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      /span>
                     <span class="text-wrapper-32">[Number of Nights]<br /></span>
                     <span class="text-wrapper-19">Number of Guests:</span>
                     <span class="text-wrapper-25">&nbsp;&nbsp;</span>
                     <span class="text-wrapper-20">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                     <span class="text-wrapper-32"> 1 Adults &amp; 1 Child<br /></span>
                     <span class="text-wrapper-19">Booked By:</span>
                     <span
                         class="text-wrapper-23">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&n
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nb
      bsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                     </span>
                     <span class="text-wrapper-20">&nbsp;</span>
                     <span class="text-wrapper-32">Arafat Jaman Chowdhury</span>
                 </p>
                 <div class="rectangle-8"></div>
                 <div class="rectangle-9"></div>
                 <div class="text-wrapper-33">CORPORATE OFFICE (Fare.com.bd)</div>
                 <p class="text-wrapper-34">House - 4, Road - 15, Block - D (2nd Flr.) 
      haka - 1213</p>
                 <div class="group-8">
                     <div class="group-9">
                         <div class="text-wrapper-35">+88 01844522115</div>
                         <img class="img-2" src="img/frame-3.svg" />
                     </div>
                     <div class="group-10">
                         <div class="text-wrapper-35">+88 09617888555</div>
                         <img class="img-2" src="img/layer-1.svg" />
                     </div>
                     <div class="group-11">
                         <div class="text-wrapper-36">sales@fare.com.bd</div>
                         <img class="svg" src="img/svg-2439.svg" />
                     </div>
                     <div class="group-12">
                         <div class="group-13">
                             <div class="text-wrapper-37">www.fare.com.bd</div>
                         </div>
                         <img class="img-2" src="img/frame-2.svg" />
                     </div>
                 </div>
                 <img class="frame-2" src="img/image.svg" />
             </div>
         </div>
      /body>
      /html>`;
exports.InvoiceMail = InvoiceMail;
