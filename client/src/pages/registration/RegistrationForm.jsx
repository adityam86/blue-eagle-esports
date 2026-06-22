import { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';
import axios from 'axios';
import { ArrowLeft, ArrowRight, CheckCircle, Loader2, Sparkles, Trophy } from 'lucide-react';

// Import Steps
import Step1Personal from './steps/Step1Personal';
import Step2Parent from './steps/Step2Parent';
import Step3Address from './steps/Step3Address';
import Step4Club from './steps/Step4Club';
import Step5Competition from './steps/Step5Competition';
import Step6Documents from './steps/Step6Documents';
import Step7Declaration from './steps/Step7Declaration';
import Step8Payment from './steps/Step8Payment';

const steps = [
  'Identity Matrix',
  'Guardians Guild',
  'GPS Coordinates',
  'Club Alliance',
  'Class & Attributes',
  'Credentials Vault',
  'Player Oath',
  'Unlock License'
];

// Yup Validation Schema
const schema = yup.object().shape({
  fullName: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  mobile: yup.string().matches(/^[0-9]{10}$/, 'Must be exactly 10 digits').required('Mobile is required'),
  dateOfBirth: yup.date().required('Date of Birth is required').typeError('Valid date required'),
  gender: yup.string().required('Gender is required'),
  
  fatherName: yup.string().when('age', {
    is: (age) => age < 18,
    then: () => yup.string().required('Father name required for minors'),
    otherwise: () => yup.string().optional()
  }),
  motherName: yup.string().when('age', {
    is: (age) => age < 18,
    then: () => yup.string().required('Mother name required for minors'),
    otherwise: () => yup.string().optional()
  }),
  parentMobile: yup.string().when('age', {
    is: (age) => age < 18,
    then: () => yup.string().matches(/^[0-9]{10}$/, 'Must be exactly 10 digits').required('Parent mobile required'),
    otherwise: () => yup.string().optional()
  }),
  parentEmail: yup.string().when('age', {
    is: (age) => age < 18,
    then: () => yup.string().email('Invalid email').required('Parent email required'),
    otherwise: () => yup.string().optional()
  }),

  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  pinCode: yup.string().matches(/^[0-9]{6}$/, 'Must be 6 digits').required('PIN code required'),

  ageGroup: yup.string().required('Age group is required'),
  category: yup.string().required('Category is required'),
  events: yup.array().min(1, 'Select at least one event'),

  agreeTerms: yup.boolean().oneOf([true], 'You must accept the terms and conditions'),
  digitalSignature: yup.string().required('Digital signature is required')
});

import RazorpayCheckout from '../../components/RazorpayCheckout';

export default function RegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [orderData, setOrderData] = useState(null);
  const navigate = useNavigate();

  const methods = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      country: 'India',
      events: []
    }
  });

  const { handleSubmit, trigger, reset, getValues } = methods;

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await axios.get('/api/registration/progress', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        if (res.data) {
          if (res.data.dateOfBirth) {
            res.data.dateOfBirth = new Date(res.data.dateOfBirth).toISOString().split('T')[0];
          }
          reset(res.data);
          setCurrentStep(res.data.currentStep || 1);
        }
      } catch (err) {
        console.log('No previous progress or new registration', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, [reset]);

  const validateStep = async () => {
    let fieldsToValidate;
    switch (currentStep) {
      case 1: fieldsToValidate = ['fullName', 'email', 'mobile', 'dateOfBirth', 'gender']; break;
      case 2: fieldsToValidate = ['fatherName', 'motherName', 'parentMobile', 'parentEmail']; break;
      case 3: fieldsToValidate = ['address', 'city', 'state', 'pinCode']; break;
      case 5: fieldsToValidate = ['ageGroup', 'category', 'events']; break;
      case 7: fieldsToValidate = ['agreeTerms', 'digitalSignature']; break;
      default: return true;
    }
    return await trigger(fieldsToValidate);
  };

  const nextStep = async () => {
    if (await validateStep()) {
      saveProgress(currentStep + 1);
      setCurrentStep(prev => Math.min(prev + 1, 8));
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo(0, 0);
  };

  const saveProgress = async (stepToSave) => {
    try {
      const data = getValues();
      await axios.post('/api/registration/save-step', { step: stepToSave, data }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
    } catch (err) {
      console.error('Failed to save progress', err);
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await axios.post('/api/registration/save-step', { step: 8, data }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      
      const baseFee = 500;
      const totalAmount = baseFee * (data.events?.length || 1);

      const res = await axios.post('/api/payments/create-order', {
        amount: totalAmount
      }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });

      setOrderData({
        orderId: res.data.orderId,
        amount: totalAmount,
        name: data.fullName,
        email: data.email
      });

    } catch (err) {
      alert(err.response?.data?.message || 'Error saving data');
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = async (response) => {
    try {
      await axios.post('/api/payments/verify', {
        razorpayOrderId: response.razorpay_order_id,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpaySignature: response.razorpay_signature
      }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      
      alert('🎉 Payment Successful! Player License Unlocked.');
      navigate('/dashboard');
    } catch {
      alert('Verification Failed!');
      setOrderData(null);
      setIsSubmitting(false);
    }
  };

  const handlePaymentFailure = () => {
    alert('Failed to process stakes. Try again.');
    setOrderData(null);
    setIsSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-4">
          <Sparkles className="w-10 h-10 text-blue-500 animate-spin" />
          <p className="font-semibold uppercase tracking-wider text-xs text-slate-400">Loading Character Editor...</p>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1Personal />;
      case 2: return <Step2Parent />;
      case 3: return <Step3Address />;
      case 4: return <Step4Club />;
      case 5: return <Step5Competition />;
      case 6: return <Step6Documents />;
      case 7: return <Step7Declaration />;
      case 8: return <Step8Payment />;
      default: return <Step1Personal />;
    }
  };

  if (orderData) {
    return (
      <RazorpayCheckout
        orderId={orderData.orderId}
        amount={orderData.amount}
        name={orderData.name}
        email={orderData.email}
        onSuccess={handlePaymentSuccess}
        onFailure={handlePaymentFailure}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white py-16 relative overflow-hidden">
      {/* Visual background glows */}
      <div className="absolute w-120 h-120 bg-blue-600/5 blur-[120px] rounded-full -top-40 -left-40"></div>
      <div className="absolute w-120 h-120 bg-purple-600/5 blur-[120px] rounded-full bottom-0 right-0"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-850 text-blue-400 font-semibold text-xs uppercase tracking-widest mb-4">
            <Sparkles size={14} className="animate-pulse" /> Character Editor Active
          </div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
            PLAYER CREATION MODE
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Configure your athlete profiles, select categories, upload verified credentials, and mint your license.
          </p>
        </div>

        {/* High-Tech RPG XP Progress Bar */}
        <div className="mb-12 bg-slate-900/60 border border-slate-850 p-6 rounded-[2rem] shadow-xl">
          <div className="hidden md:flex justify-between text-[10px] font-black uppercase mb-4 px-2 tracking-widest text-slate-500">
            {steps.map((label, i) => (
              <div
                key={i}
                className={`text-center w-24 transition-colors ${
                  i + 1 <= currentStep ? 'text-blue-400 font-bold' : 'text-slate-700'
                }`}
              >
                LVL {i + 1}
                <span className="block text-[8px] font-medium text-slate-500 mt-1 truncate">{label}</span>
              </div>
            ))}
          </div>
          
          {/* XP Bar */}
          <div className="h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850 p-0.5">
            <div
              className="h-full bg-linear-to-r from-blue-600 via-cyan-400 to-indigo-500 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${(currentStep / 8) * 100}%` }}
            />
          </div>
          <p className="text-center md:hidden mt-4 text-xs font-black uppercase tracking-widest text-blue-400">
            LEVEL {currentStep} OF 8: {steps[currentStep - 1]}
          </p>
        </div>

        {/* Character Form Content */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 shadow-2xl rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="min-h-[380px] text-slate-300">
                {renderStep()}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-850">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center gap-2 px-6 py-3.5 border border-slate-800 bg-slate-900/40 hover:bg-slate-900 rounded-xl text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" /> Go Back
                  </button>
                ) : <div />}

                {currentStep < 8 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-slate-950 font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl transition shadow-lg shadow-blue-600/20"
                    style={{ color: "#000" }}
                  >
                    Next Level <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-slate-950 font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl disabled:opacity-50 transition shadow-lg shadow-green-500/20"
                    style={{ color: "#000" }}
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle className="w-4 h-4" />
                    )}
                    Unlock Player License
                  </button>
                )}
              </div>
            </form>
          </FormProvider>
        </div>

      </div>
    </div>
  );
}
