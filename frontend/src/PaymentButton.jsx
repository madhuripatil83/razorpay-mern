import React from "react";

export default function PaymentButton() {
  const handlePayment = async () => {
    // 1. Create order on backend
    const res = await fetch("http://localhost:4000/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 500 }), // ₹500
    });

    const order = await res.json();

    // 2. Razorpay Checkout
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID, // from frontend .env
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,
      name: "Test Shop",
      description: "Test Transaction",
      handler: async (response) => {
        // 3. Verify payment on backend
        const verifyRes = await fetch("http://localhost:4000/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });
        const verifyData = await verifyRes.json();
        alert(verifyData.message);
      },
      theme: { color: "#3399cc" },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return <button onClick={handlePayment}>Pay ₹500</button>;
}
