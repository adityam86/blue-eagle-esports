
import { useNavigate } from "react-router-dom";

export default function Payment() {

  const navigate = useNavigate();

  const handlePayment = () => {

    const options = {
      key: "rzp_test_SooTJ4NDs8C5ML",

      amount: 199900,

      currency: "INR",

      name: "Blue Eagle Sports Club",

      description: "Sports Club Registration",

      image:
        "https://cdn-icons-png.flaticon.com/512/857/857455.png",

      handler: function (response) {

        alert(
          "Payment Successful! Payment ID: " +
            response.razorpay_payment_id
        );

        navigate("/success");
      },

      prefill: {
        name: "Blue Eagle Athlete",
        email: "athlete@example.com",
        contact: "9999999999",
      },

      theme: {
        color: "#2563eb",
      },
    };

    const razor = new window.Razorpay(options);

    razor.open();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div
        className="
          max-w-lg w-full
          bg-slate-900
          border border-slate-800
          rounded-3xl p-10
          text-center
          hover:border-blue-500
          transition-all duration-300
        "
      >

        <h1 className="text-4xl font-extrabold mb-5">
          Complete Your Payment
        </h1>

        <p className="text-slate-400 mb-8 text-lg">
          Secure your registration for Blue Eagle Sports Club.
        </p>

        <div className="bg-slate-800 rounded-2xl p-6 mb-8">

          <h2 className="text-2xl font-bold text-blue-500 mb-3">
            Registration Fee
          </h2>

          <p className="text-5xl font-extrabold">
            ₹1999
          </p>

        </div>

        <button
          onClick={handlePayment}
          className="
            w-full py-4 rounded-2xl
            bg-linear-to-r from-blue-500 to-cyan-400
            hover:scale-105
            transition-all duration-300
            font-bold text-lg
            shadow-[0_0_30px_rgba(59,130,246,0.5)]
          "
        >
          Pay Now
        </button>

      </div>

    </div>
  );
}
