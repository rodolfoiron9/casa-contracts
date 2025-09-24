import React, { useState, useEffect, useRef } from 'react';

type Message = {
  id: number;
  // FIX: Replaced `string | JSX.Element` with `React.ReactNode` to resolve namespace error and correctly type content that can be a string or JSX.
  text: React.ReactNode;
  sender: 'bot' | 'user' | 'options';
};

type FormData = {
    postcode: string;
    propertyType: string;
    insulation: string;
    windows: string;
    heating: string;
};

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [formData, setFormData] = useState<FormData>({
    postcode: '',
    propertyType: '',
    insulation: '',
    windows: '',
    heating: '',
  });
  const chatEndRef = useRef<HTMLDivElement>(null);

  const initialMessage: Message = { id: 1, text: "Hi! I’m CASA’s Grant Bot. Quick question: Are you looking to cut energy bills or claim government grants in London?", sender: 'bot' };

  useEffect(() => {
    if (isOpen) {
        if(messages.length === 0) {
            setTimeout(() => setMessages([initialMessage]), 500);
        }
    } else {
        // Reset chat on close for better UX
        setMessages([]);
        setStep(0);
        setInputValue('');
        setFormData({ postcode: '', propertyType: '', insulation: '', windows: '', heating: '' });
    }
  }, [isOpen]);
  
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const calculateAndRespond = (finalData: FormData) => {
    let baseSavings = 0;
    switch (finalData.propertyType) {
      case 'Terrace': baseSavings = 950; break;
      case 'Semi-detached': baseSavings = 1250; break;
      case 'Detached': baseSavings = 1600; break;
      case 'Flat': baseSavings = 600; break;
    }

    let multiplier = 1.0;
    switch (finalData.insulation) {
      case 'Poor/None': multiplier += 0.20; break;
      case 'Unsure': multiplier += 0.10; break;
    }
    switch (finalData.windows) {
      case 'Single Glazed': multiplier += 0.15; break;
      case 'Mixed': multiplier += 0.05; break;
    }
    switch (finalData.heating) {
      case 'Oil Boiler':
      case 'Electric': multiplier += 0.25; break;
      case 'Other': multiplier += 0.05; break;
    }

    const finalSavings = Math.round((baseSavings * multiplier) / 10) * 10;
    const botResponseText = `Thank you. Based on your details, you have a high chance of qualifying for the £7,500 grant and could save around £${finalSavings.toLocaleString()} annually.`;
    
    setTimeout(() => {
        const botResponse = { id: Date.now() + 1, text: botResponseText, sender: 'bot' as 'bot'};
        setMessages(prev => [...prev, botResponse]);
        
        setTimeout(() => {
            const finalMsg = { id: Date.now() + 2, text: "The next step is a free, no-obligation survey to give you a fixed quote. Shall we get you booked in?", sender: 'bot' as 'bot'};
            const finalOptions = { id: Date.now() + 3, sender: 'options' as 'options', text: <a href="#/contact" onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full">Book My Free Survey</a>};
            setMessages(prev => [...prev, finalMsg, finalOptions]);
        }, 1500);
    }, 1000);

    setStep(6); // Final step
  };
  
  const handleOptionClick = (answer: string, currentStep: number) => {
    const userMessage: Message = { id: Date.now(), text: answer, sender: 'user'};
    setMessages(prev => [...prev, userMessage]);
    
    const nextStep = currentStep + 1;
    let newFormData = { ...formData };

    switch (currentStep) {
        case 0: break; // Initial "Yes" click
        case 2: newFormData.propertyType = answer; break;
        case 3: newFormData.insulation = answer; break;
        case 4: newFormData.windows = answer; break;
        case 5:
            newFormData.heating = answer;
            setFormData(newFormData);
            calculateAndRespond(newFormData);
            return;
    }

    setFormData(newFormData);
    setStep(nextStep);
    
    setTimeout(() => {
      let botResponse: Message;
      switch (nextStep) {
        case 1:
          botResponse = { id: Date.now() + 1, text: "Great! To check your eligibility, what's your London postcode? (e.g., E17, SW4)", sender: 'bot' };
          break;
        case 3:
          botResponse = { id: Date.now() + 1, text: "Got it. How would you describe your home's insulation?", sender: 'bot' };
          break;
        case 4:
          botResponse = { id: Date.now() + 1, text: "Thanks. And what type of windows do you have?", sender: 'bot' };
          break;
        case 5:
          botResponse = { id: Date.now() + 1, text: "Almost there! What is your current main heating system?", sender: 'bot' };
          break;
        default: return;
      }
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handlePostcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    
    const postcode = inputValue.trim().toLowerCase();
    setFormData(prev => ({ ...prev, postcode }));

    const isEligible = ['e', 'n', 'w', 's', 'ec', 'wc'].some(prefix => postcode.startsWith(prefix));
    
    setTimeout(() => {
      let botResponse: Message;
      if (isEligible) {
        botResponse = { id: Date.now() + 1, text: "Perfect, we serve your area! What type of property do you have?", sender: 'bot' };
        setMessages(prev => [...prev, botResponse]);
        setStep(2);
      } else {
        botResponse = { id: Date.now() + 1, text: "Based on the postcode provided, you may not be eligible for the primary grants. However, other financing options are available.", sender: 'bot' };
        setMessages(prev => [...prev, botResponse]);
        setTimeout(() => {
            const finalOptions: Message = { id: Date.now() + 2, sender: 'options', text: <a href="#/contact" onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full">Contact Us For Options</a>};
            setMessages(prev => [...prev, finalOptions]);
        }, 1000);
        setStep(99);
      }
    }, 1000);

    setInputValue('');
  };

  const renderFooter = () => {
    const buttonClass = "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2";
    switch(step) {
      case 0:
        return <button onClick={() => handleOptionClick("Yes, I'm in London!", 0)} className={`${buttonClass} w-full`}>Yes, I'm in London!</button>;
      case 1:
        return (
          <form onSubmit={handlePostcodeSubmit} className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter postcode..."
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              aria-label="Postcode input"
            />
            <button type="submit" className={buttonClass}>Send</button>
          </form>
        );
      case 2:
        const propertyTypes = ['Terrace', 'Semi-detached', 'Detached', 'Flat'];
        return (
          <div className="grid grid-cols-2 gap-2">
            {propertyTypes.map(type => <button key={type} onClick={() => handleOptionClick(type, 2)} className={buttonClass}>{type}</button>)}
          </div>
        );
      case 3:
          const insulationTypes = ['Good (Cavity/Loft)', 'Poor/None', 'Unsure'];
          return (
              <div className="flex flex-col gap-2">
                  {insulationTypes.map(type => <button key={type} onClick={() => handleOptionClick(type, 3)} className={buttonClass}>{type}</button>)}
              </div>
          );
      case 4:
          const windowTypes = ['Double Glazed', 'Single Glazed', 'Mixed'];
          return (
              <div className="flex flex-col gap-2">
                  {windowTypes.map(type => <button key={type} onClick={() => handleOptionClick(type, 4)} className={buttonClass}>{type}</button>)}
              </div>
          );
      case 5:
          const heatingTypes = ['Gas Boiler', 'Oil Boiler', 'Electric', 'Other'];
          return (
              <div className="grid grid-cols-2 gap-2">
                  {heatingTypes.map(type => <button key={type} onClick={() => handleOptionClick(type, 5)} className={buttonClass}>{type}</button>)}
              </div>
          );
      default:
        return null;
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 bg-primary text-primary-foreground w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-primary/90 transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-label="Open chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.068.158 2.148.279 3.238.364.466.037.893.281 1.153.671L12 21l2.652-3.978c.26-.39.687-.634 1.153-.671.97-.086 1.953-.205 2.923-.356C20.623 15.754 21.75 14.36 21.75 12.76c0-1.6-1.123-2.994-2.707-3.227-1.068-.158-2.148-.279-3.238-.364-.466-.037-.893-.281-1.153-.671L12 3 9.348 6.978c-.26.39-.687-.634-1.153-.671-.97.086-1.953.205-2.923.356C3.377 9.766 2.25 11.16 2.25 12.76z" />
        </svg>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 w-80 sm:w-96 h-[32rem] bg-card rounded-lg shadow-xl z-50 flex flex-col border">
      <div className="bg-primary p-4 text-primary-foreground flex justify-between items-center rounded-t-lg">
        <h3 className="font-bold">CASA Grant Bot</h3>
        <button 
          onClick={() => setIsOpen(false)} 
          aria-label="Close chat" 
          className="rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span className="sr-only">Close</span>
        </button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'options' ? (
                <div className="w-full mt-2">{msg.text}</div>
             ) : (
                 <div className={`rounded-lg px-4 py-2 max-w-[85%] text-sm shadow-sm ${msg.sender === 'bot' ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground'}`}>
                    {msg.text}
                </div>
            )}
          </div>
        ))}
         <div ref={chatEndRef} />
      </div>
       <div className="p-4 border-t bg-background rounded-b-lg">
            {renderFooter()}
        </div>
    </div>
  );
};

export default Chatbot;