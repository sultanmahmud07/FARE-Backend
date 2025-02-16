"use strict";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingPaidPDF = void 0;
const bookingPaidPDF = (paidBookingInfo, bookingDetails, totalBasePrice) => {
    var _a, _b, _c;
    return `
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html lang="en">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Invoice</title>
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    />
    <style type="text/css">
        body {
           width: 95%;
           height:100%;
          margin: 0 auto;
          padding:8mm 8mm; 
          box-sizing: border-box;
          font-family: Arial, sans-serif;
          font-size: 11px;
          background:white;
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
          bottom: -12px;
          background: #92c84e;
          padding: 0px 40px;
          font-size: 25px;
          left: 2%;
          color: white;
        }

        .top_section h2 {
          color: black;
          font-size: 25px;
        }

        .logo_img img {
          width: 140px;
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
          margin-top: 10px;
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
          font-size: 11px;
        }

        .i_right {
          padding: 10px;
          font-size: 11px;
        }

        .res-value {
          padding-left: 50px;
          line-height: 2;
          font-size: 11px;
        }

        .res-property {
          line-height: 2;
          color: gray;
          font-size: 11px;
        }

        .check_left {
        font-size: 11px;
        }

        .res-and-cus-title {
          border-bottom: 1px solid #c9c9c9;
          border-top: 1px solid #c9c9c9;
          background: #f2f2f2;
          padding: 3px;
          text-transform: uppercase;
          margin: 5px 0;
          font-size: 13px;
        }

        .customer-table {
          width: 100%;
        }

        .item-rate-amount {
          width: 100%;
        }

        .item-poperty {
          background: #f2f2f2;
          padding: 5px 10px;
          margin-bottom: 0;
          font-size: 12px;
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

        .item-total-amount {
          margin-left: auto;
          text-align: left;
          line-height: 1.5;
          font-size: 12px;
        }

        .transaction-title {
          margin: 5px 0;
        }

        .transaction-table {
          width: 100%;
        }

        .total-balance {
        background-color: #f2f2f2;
        padding: 5px 10px;
        text-align: center;
        color: red;
      }

        .balance-table {
          margin-left: auto;
        }

        .term-condition-main {
          border: 2px solid gray;
          padding: 10px;
          border-radius: 10px;
          margin-top: 20px;
          font-size: 11px;
        }

        .nb-inner {
          color: #0699eb;
          margin-top: 3px;
          font-size: 11px;
          margin-bottom: 5px;
        }

        .footer-main {
          text-align: center;
        }

        .footer-table {
          width: 100%;
          /* margin-top: 25px; */
        }

        .contact p {
          font-size: 16px;
          margin: 5px 10px;
        }

        .contact {
          margin: auto;
          font-size: 12px;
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
          margin-top: 5px;
        }

        .tax{
          font-size: 10px;
        }

        .fare-loto-text {
      text-align: right;
      color: #f2f2f2;
      font-weight: bold;
      margin: 0;
      font-size: 30px;
      font-style: italic;
      font-family: sans-serif;
      letter-spacing: 3.5px;

    }

    .fare-loto-text-content {
      text-align: right;
      display: block;
      color: white;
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
              <h1 class="fare-loto-text">FARE</h1>
            <span class="fare-loto-text-content">Hotel | Flight | Car</span>
            </td>
            <td>
              <p class="paid-unpaid">PAID</p>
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
                <span class="date">${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.check_in_date}</span>
              </p>
              <p class="check">
                <span class="name">Check-out: </span>
                <span class="date">${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.check_out_date}</span>
              </p>
            </td>
            <td class="check_right">
              <div class="invoice_box">
                <table class="invoice_table">
                  <tr>
                    <td class="i_left">
                      <p>Booking ID :</p>
                      <p>Created : </p>
                    </td>
                    <td class="i_right">
                      <p>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.bookingId}</p>
                      <p>${new Date().toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })}</p>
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
                    <li>Number of Guests:</li>
                    <li>Booked By:</li>
                    <li>Coupon Used:</li>
                  </ul>
                </td>
                <td class="res-value">
                  <p>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.bookingId}</p>
                  <p>${new Date().toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })}</p>
                  <p>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.hotelName}</p>
                  <p>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.number_of_guests}</p>
                  <p>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.userName}</p>
                  <p>${(paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.coupon)
        ? paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.coupon
        : 'No Coupon Used'}</p>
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
                  <h5>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.userName}</h5>
                </td>
                <td class="flex-property">
                  <p>Address</p>
                  <h5>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.address}</h5>
                </td>
                <td class="flex-property">
                  <p>Email</p>
                  <h5>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.userEmail}</h5>
                </td>
                <td class="flex-property">
                  <p>Mobile</p>
                  <h5>${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.userNumber}</h5>
                </td>
              </tr>
            </table>
          </div>
        </div>

        <div class="item-rate-amount-main">
          <table class="item-rate-amount">

          <tr>
          <th class="item-poperty">ROOM TYPE</th>
          <th class="item-poperty">QUANTITY & NIGHT</th>
          <th class="item-poperty">AMOUNT</th>
        </tr>
          ${bookingDetails
        .map(
    //@ts-ignore
    info => `
            <tr>
              <td class="item-left">
                
                <p class="item-bg">${info.roomName}</p>
              </td>
              <td class="rate-center">
                
                <p class="item-bg">   ${info.totalRoom} <span>x</span> ${info.totalDays} Night</p>
              </td>
              <td class="amount-right">
                
                <p class="item-bg">  BDT ${
    // info.roomPrice * info.totalDays * info.totalRoom
    info.roomPrice * info.totalRoom * info.totalDays >
        info.totalPerRoomPrice
        ? info.roomPrice * info.totalRoom * info.totalDays
        : info.totalPerRoomPrice}</p>
              </td>
            </tr>
            `)
        .join('')}
          </table>
          <table class="item-total-amount">
            <tr>
              <td class="item-amount">
              <h4>Extra Service: ${(_a = paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.services) === null || _a === void 0 ? void 0 : _a.map((s) => `<span  class="extra">${s.title} </span>`)}</h4>                
                <h4>Discount :</h4>
                <h4>Subtotal :</h4>
                <h4>Paid Amount :</h4>
                <h4>Due Amount :</h4>
              </td>
              <td>
                <p class="amount">BDT ${((_b = paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.services) === null || _b === void 0 ? void 0 : _b.reduce((total, s) => total + s.price, 0)) * paidBookingInfo.totalNights}</p>
                <p class="amount">BDT  ${totalBasePrice > (paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.totalPrice)
        ? totalBasePrice -
            (paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.totalPrice) +
            ((_c = paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.services) === null || _c === void 0 ? void 0 : _c.reduce((total, s) => total + s.price, 0)) *
                paidBookingInfo.totalNights
        : 0}</p>
                <p class="amount">BDT ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.totalPrice}</p>
                <p class="amount">BDT ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.paybleAmount}</p>
                <p class="amount">BDT ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.dueAmount}</p>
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
              <td class="item-amount"><h4>Total Amount:</h4></td>
              <td><p class="amount">BDT ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.totalPrice}</p></td>
            </tr>
            <tr>
              <td class="item-amount">
                <p><span class="tax">(Price includes TAX & Services)</span></p>
              </td>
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
                  <p class="item-bg">${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.date}</p>
                </td>
                <td class="transaction-center">
                  <h4 class="item-poperty">GATEWAY</h4>
                  <p class="item-bg">${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.payment_method}</p>
                </td>
                <td class="transaction-center">
                  <h4 class="item-poperty">TRANSACTION ID</h4>
                  <p class="item-bg">${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.transaction_id}</p>
                </td>
                <td class="transaction-center">
                  <h4 class="item-poperty">AMOUNT</h4>
                  <p class="item-bg">BDT ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.paybleAmount}</p>
                </td>
              </tr>
            </table>
          </div>
          <div class="total-balance">
            <table class="balance-table">
              <tr>
                <td>
                  <h4>Due :</h4>
                </td>
                <td>
                  <h4 class="amount">Rest of the amount BDT ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.dueAmount} you have to pay physically in
                    hotel check in time.</h4>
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
              mentioned in the FARE package, then only that specific bill
              will be charged by ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.hotelName}
            </li>
            <li>
              Any damages caused by the guest will be charged by ${paidBookingInfo === null || paidBookingInfo === void 0 ? void 0 : paidBookingInfo.hotelName}
            </li>
            <li>
              FARE is an online-based booking platform. FARE is
              only responsible for its own website booking.
            </li>
            <li>FARE won’t be liable for any kind of manual booking.</li>
            <li>
              Please clearly see the cancellation policy when you book your stay
              on FARE
            </li>
          </ul>
        </div>

        <div class="nb">
          <p class="nb-inner">
            N.B: Refunds will be processed by FARE within 7 working days
            if you meet the requirements outlined on the website.
          </p>
        </div>

        <footer class="footer-main">
          <table class="footer-table">
            <tr>
              <td>
                <h4 class="office">CORPORATE OFFICE (FARE)</h4>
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
                    <td>
                      <span class="phone"
                        ><i class="fa-solid fa-earth-americas"></i
                      ></span>
                      www.fare.com.nexus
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
};
exports.bookingPaidPDF = bookingPaidPDF;
