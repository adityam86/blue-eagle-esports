import { useEffect } from 'react';

const RazorpayCheckout = ({ orderId, amount, name, email, onSuccess, onFailure }) => {
  const loadRazorpay = () => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: 'INR',
        name: 'Sports Club',
        description: 'Competition Registration Fee',
        order_id: orderId,
        prefill: {
          name: name,
          email: email,
        },
        theme: {
          color: '#2563eb',
        },
        handler: function (response) {
          onSuccess(response);
        },
        modal: {
          ondismiss: function() {
            onFailure();
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    };
  };

  useEffect(() => {
    if (orderId) {
      loadRazorpay();
    }
  }, [orderId]);

  return <div className="text-center py-8">Redirecting to secure payment...</div>;
};

export default RazorpayCheckout;
