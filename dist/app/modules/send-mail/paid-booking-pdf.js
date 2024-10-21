"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaidBookingPDF = void 0;
/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-ignore
const PaidBookingPDF = PaidBookingInfo => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>Invoice</title>
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    />
    <style>
      
      body {
        color: #333333;
        font-size: 16px;
        background-color: #f3fdfd;
        padding: 0px;
        margin: 0;
        font-family: "Outfit", sans-serif;
      }

      ul,
      li,
      h2,
      h4,
      h3,
      p {
        margin: 0;
      }

      h2,
      h3 {
        font-family: "Alegreya Sans SC", sans-serif;
      }

      main {
        width: 95%;
        margin: auto;
      }

      header {
        background-color: #23bcec;
      }
      .invice-write {
        margin-bottom: 30px;
      }
      .top_section {
        width: 95%;
        margin: auto;
        position: relative;
      }

      .paid-unpaid {
        position: absolute;
        bottom: -16px;
        background: #92c84e;
        padding: 0px 40px;
        font-size: 30px;
        left: 2%;
        color: white;
      }

      .top_section h2 {
        color: black;
        font-size: 30px;
      }

      .logo_img img {
        width: 160px;
      }
      .logo_img {
        width: 100%;
        text-align: right;
      }
      .fare-table-header {
        width: 100%;
      }
      .invoice-flex {
        margin-left: auto;
      }
      .check_table {
        width: 100%;
        margin-top: 40px;
        line-height: 1.5;
      }
      .flex-property p {
        color: gray;
      }
      .name {
        color: gray;
      }
      .date {
        font-weight: 500;
        margin-left: 20px;
      }
      .invoice_table {
        margin-left: auto;
        background-color: white;
      }
      .i_left {
        background-color: gainsboro;
        padding: 10px;
      }
      .i_right {
        padding: 10px;
      }
      .res-value {
        padding-left: 50px;
        line-height: 2;
      }
      .res-property {
        line-height: 2;
        color: gray;
      }
      .res-and-cus-title {
        border-bottom: 1px solid #c9c9c9;
        border-top: 1px solid #c9c9c9;
        background: #f2f2f2;
        padding: 3px;
        text-transform: uppercase;
        margin: 20px 0;
      }
      .customer-table {
        width: 100%;
      }
      .item-rate-amount {
        width: 100%;
      }
      .item-poperty {
        background: #f2f2f2;
        padding: 10px;
        margin-bottom: 0;
      }
      .item-bg {
        background-color: white;
        padding: 10px;
      }
      .rate-center {
        text-align: center;
      }
      .amount-right {
        text-align: right;
      }
      /* .amount {
        margin-left: 10px;
      } */
      .item-total-amount {
        margin-left: auto;
        text-align: left;
        line-height: 1.5;
      }
      .transaction-title {
        margin-top: 20px;
        margin-bottom: 20px;
      }
      .transaction-table {
        width: 100%;
      }
      .total-balance {
        background-color: #f2f2f2;
        padding: 10px;
      }
      .balance-table {
        margin-left: auto;
      }
      .term-condition-main {
        border: 2px solid gray;
        padding: 10px;
        border-radius: 10px;
        margin-top: 20px;
        font-size: 13px;
      }
      .nb-inner {
        color: #0699eb;
        margin-top: 3px;
      }
      .footer-main {
        text-align: center;
      }
      .footer-table {
        width: 100%;
        margin-top: 25px;
      }
      .contact p {
        font-size: 16px;
        margin: 5px 10px;
      }
      .contact {
        margin: auto;
      }
      .phone {
        font-weight: 600;
        margin-left: 10px;
      }
      .office {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        background: #fff;
        padding: 2px 10px;
      }
      .transaction-center {
        text-align: center;
      }
      .trams {
        color: #a6a6a6;
        margin-bottom: 5px;
      }
      .item-amount {
        text-align: right;
        padding-right: 30px;
      }
      .border-item {
        border-bottom: 1px solid #a6a6a6;
        margin: 1px 0;
        width: 100%;
      }
      .house-road {
        margin-top: 20px;
      }
    </style>
  </head>

  <body>
    <header>
      <div class="top_section">
        <table class="fare-table-header">
          <tr class="invoice-flex">
            <td>
              <h2 class="invice-write">Booking Invoice</h2>
            </td>
            <td>
              <div class="logo_img">
                <img
                  src="https://i.ibb.co/wBYfHjy/Rectangle-5-2.png"
                  alt="logo"
                />
              </div>
            </td>
            <td>
              <p class="paid-unpaid">Paid</p>
            </td>
          </tr>
        </table>
      </div>
    </header>
    <main>
      <div id="pdf_main" class="ll">
        <table class="check_table">
          <tr>
            <td class="check_left">
              <p class="check">
                <span class="name">Check-in: </span>
                <span class="date">${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_in_date}</span>
              </p>
              <p class="check">
                <span class="name">Check-out: </span>
                <span class="date">${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_out_date}</span>
              </p>
            </td>
            <td class="check_right">
              <div class="invoice_box">
                <table class="invoice_table">
                  <tr>
                    <td class="i_left">
                      <p>INVOICE #</p>
                      <p>Created</p>
                    </td>
                    <td class="i_right">
                      <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.bookingId}</p>
                      <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_in_date}</p>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>
        </table>
        <div class="reservation-main">
          <h3 class="res-and-cus-title">Reservation Details</h3>
          <div class="reservation-inner">
            <table class="reservation-table">
              <tr>
                <td class="res-property">
                  <ul>
                    <li>Booking ID:</li>
                    <li>Booking Date:</li>
                    <li>Hotel Name:</li>
                    <li>Room Type:</li>
                    <li>Number of Nights:</li>
                    <li>Number of Guests:</li>
                    <li>Booked By:</li>
                  </ul>
                </td>
                <td class="res-value">
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.bookingId}</p>
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_out_date}/p>
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.hotelName}</p>
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_out_date}</p>
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_out_date}</p>
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.total_adult}</p>
                  <p>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.name}</p>
                </td>
              </tr>
            </table>
          </div>
        </div>
        <div class="customer-section-main">
          <h3 class="res-and-cus-title">Customer Details</h3>
          <div class="customer-section-inner">
            <table class="customer-table">
              <tr>
                <td class="flex-property">
                  <p>Name</p>
                  <h5>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.name}</h5>
                </td>
                <td class="flex-property">
                  <p>Address</p>
                  <h5>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.address}</h5>
                </td>
                <td class="flex-property">
                  <p>Email</p>
                  <h5>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.email}</h5>
                </td>
                <td class="flex-property">
                  <p>Mobile</p>
                  <h5>${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.number}</h5>
                </td>
              </tr>
            </table>
          </div>
        </div>

        <div class="item-rate-amount-main">
          <table class="item-rate-amount">
            <tr>
              <td class="item-left">
                <h4 class="item-poperty">Hotel / Property Name</h4>
                <p class="item-bg">${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.hotelName}</p>
              </td>
              <td class="rate-center">
                <h4 class="item-poperty">RATE</h4>
                <p class="item-bg">Room 1 <span>x</span> 1 Night</p>
              </td>
              <td class="amount-right">
                <h4 class="item-poperty">AMOUNT</h4>
                <p class="item-bg">BDT ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.totalPrice}</p>
              </td>
            </tr>
          </table>
          <table class="item-total-amount">
            <tr>
              <td class="item-amount">
                <h4>Subtotal :</h4>
                <h4>Discount :</h4>
              </td>
              <td>
                <p class="amount">BDT ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.totalPrice}</p>
                <p class="amount">BDT ${(PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.discountAmount)
    ? PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.discountAmount
    : '0'}</p>
              </td>
            </tr>
          </table>
          <table class="border-item">
            <tr>
              <td></td>
            </tr>
          </table>
          <table class="item-total-amount">
            <tr>
              <td class="item-amount"><h4>Total Amount :</h4></td>
              <td><p class="amount">BDT ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.totalPrice}</p></td>
            </tr>
          </table>
        </div>

        <div class="transaction-section-main">
          <h4 class="transaction-title res-and-cus-title">TRANSACTION</h4>
          <div class="transaction-section-inner">
            <table class="transaction-table">
              <tr>
                <td class="transaction-center">
                  <h4 class="item-poperty">TRANSACTION DATE</h4>
                  <p class="item-bg">${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.check_in_date}</p>
                </td>
                <td class="transaction-center">
                  <h4 class="item-poperty">GATEWAY</h4>
                  <p class="item-bg">${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.payment_method}</p>
                </td>
                <td class="transaction-center">
                  <h4 class="item-poperty">TRANSACTION ID</h4>
                  <p class="item-bg">${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.transaction_id}</p>
                </td>
                <td class="transaction-center">
                  <h4 class="item-poperty">AMOUNT</h4>
                  <p class="item-bg">BDT ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.totalPrice}</p>
                </td>
              </tr>
            </table>
          </div>

          <div class="total-balance">
            <table class="balance-table">
              <tr>
                <td>
                  <h4>Balance :</h4>
                </td>
                <td>
                  <h4 class="amount">BDT ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.totalPrice}</h4>
                </td>
              </tr>
            </table>
          </div>
        </div>

        <div class="term-condition-main">
          <h4 class="trams">Terms & Condition Applicable</h4>
          <ul>
            <li>
              If the guest takes anything extra like food/services which is not
              mentioned in the fare.com.bd package, then only that specific bill
              will be charged by ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.hotelName}
            </li>
            <li>
              Any damages caused by the guest will be charged by ${PaidBookingInfo === null || PaidBookingInfo === void 0 ? void 0 : PaidBookingInfo.hotelName}
            </li>
            <li>
              Fare.com.bd is an online-based booking platform. Fare.com.bd is
              only responsible for its own website booking.
            </li>
            <li>Fare.com.bd won’t be liable for any kind of manual booking.</li>
            <li>
              Please clearly see the cancellation policy when you book your stay
              on fare.com.bd
            </li>
          </ul>
        </div>

        <div class="nb">
          <p class="nb-inner">
            N.B: Refunds will be processed by Fare.com.bd within 7 working days
            if you meet the requirements outlined on the website.
          </p>
        </div>

        <footer class="footer-main">
          <table class="footer-table">
            <tr>
              <td>
                <h4 class="office">CORPORATE OFFICE (Fare.com.bd)</h4>
              </td>
            </tr>
            <tr>
              <td>
                <hr />
              </td>
            </tr>
            <tr>
              <td>
                <div class="house-road"></div>
                House - 4, Road - 15, Block - D (2nd Flr.) , Banani , Dhaka -
                1213
              </td>
            </tr>
            <tr>
              <td>
                <table class="contact">
                  <tr>
                    <td>
                      <span class="phone"
                        ><i class="fa-solid fa-phone"></i
                      ></span>
                      +88 09617888555
                    </td>
                    <td>
                      <span class="phone"
                        ><i class="fa-solid fa-mobile-screen-button"></i
                      ></span>
                      +88 01844522115
                    </td>
                    <!-- <td><span class="phone">Phone-1:</span> +88 09617888555</td>
                    <td><span class="phone">Phone-2:</span> +88 01844522115</td> -->
                    <td>
                      <span class="phone"
                        ><i class="fa-regular fa-envelope"></i
                      ></span>
                      sales@fare.com.bd
                    </td>
                    <td>
                      <span class="phone"
                        ><i class="fa-solid fa-earth-americas"></i
                      ></span>
                      www.fare.com.bd
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </footer>
      </div>
    </main>
  </body>
</html>
`;
exports.PaidBookingPDF = PaidBookingPDF;
