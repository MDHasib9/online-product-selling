"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

const product = {
  name: "SoundPod Mini",
  category: "EVERYDAY AUDIO, REIMAGINED",
  description:
    "Big, room-filling sound in a pocket-sized speaker. Take your favourite songs from slow mornings to late-night hangouts.",
  price: 1490,
  oldPrice: 1990,
  images: [
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1606400082777-ef05f3c5cde2?auto=format&fit=crop&w=900&q=85",
  ],
};

const deliveryFee = 140;

const sellerPhone = "01867555342";
const sellerWhatsApp = `880${sellerPhone.slice(1)}`;
const paymentNumbers = {
  bKash: sellerPhone,
  Nagad: sellerPhone,
};

type IconName = "bag" | "arrow" | "play" | "truck" | "shield" | "headphones" | "close" | "check" | "whatsapp" | "copy";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    play: <path d="m9 6 10 6-10 6V6Z" />,
    truck: <><path d="M3 6h11v11H3z" /><path d="M14 10h4l3 3v4h-7z" /><circle cx="7.5" cy="19" r="1.5" /><circle cx="17.5" cy="19" r="1.5" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    headphones: <><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><path d="M5 14h2v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Zm14 0h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2Z" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    whatsapp: <><path d="M20.1 3.9A11.4 11.4 0 0 0 2.2 17.6L1 23l5.5-1.4A11.4 11.4 0 1 0 20.1 3.9Z" /><path d="M8.2 7.7c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.9 2c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.6 1.1 1.5 1.9 2.5 2.5.3.2.5.2.7 0l.8-.9c.2-.2.4-.3.7-.1l1.9.9c.3.2.4.3.4.5a2.8 2.8 0 0 1-1 1.8c-.6.5-1.3.7-2 .5-1.2-.2-2.7-.8-4.3-2.3-1.3-1.2-2.2-2.8-2.5-4-.2-.9.1-1.7.6-2.3Z" /></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Bn({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`bn-copy ${className}`} lang="bn">{children}</span>;
}

export default function Home() {
  const [activeImage, setActiveImage] = useState(0);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [step, setStep] = useState<"details" | "payment" | "ready">("details");
  const [paymentMethod, setPaymentMethod] = useState<"bKash" | "Nagad">("bKash");
  const [orderDetails, setOrderDetails] = useState({
    name: "",
    phone: "",
    address: "",
    area: "",
  });
  const [transactionId, setTransactionId] = useState("");
  const [paymentNumberStatus, setPaymentNumberStatus] = useState("");

  const whatsAppUrl = `https://wa.me/${sellerWhatsApp}`;

  function openCheckout() {
    setStep("details");
    setCheckoutOpen(true);
  }

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep("payment");
  }

  function submitPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (paymentNumbers[paymentMethod].trim() && transactionId.trim()) {
      setStep("ready");
    }
  }

  async function copyPaymentNumber() {
    try {
      await navigator.clipboard.writeText(paymentNumbers[paymentMethod]);
      setPaymentNumberStatus(`${paymentMethod} number copied · ${paymentMethod} নম্বর কপি হয়েছে`);
    } catch {
      setPaymentNumberStatus("Copy unavailable · কপি করা যাচ্ছে না, নম্বরটি হাতে কপি করুন।");
    }
  }

  return (
    <main>
      <div className="announcement">
        <span>Simple, flat delivery charge: ৳140 <Bn className="announcement-bn">ডেলিভারি চার্জ মাত্র ৳১৪০</Bn></span>
        <span className="announcement-separator">•</span>
        <Bn className="announcement-bangla">সারা বাংলাদেশে ডেলিভারি</Bn>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" aria-label="SecondBD home">
          <span className="brand-mark">2</span>
          <span>Second<span className="brand-accent">BD</span></span>
        </a>
        <nav className="header-links" aria-label="Main navigation">
          <a href="#product"><span>The product</span><Bn>পণ্যটি</Bn></a>
          <a href="#why-us"><span>Why SecondBD</span><Bn>SecondBD সম্পর্কে</Bn></a>
        </nav>
        <a
          className="header-contact"
          href={whatsAppUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp support at ${sellerPhone}`}
          title="Message us on WhatsApp"
        >
          <Icon name="whatsapp" size={17} />
          <span>WhatsApp support</span>
          <Bn className="header-bn">হোয়াটসঅ্যাপে সহায়তা</Bn>
          <span className="support-number">{sellerPhone}</span>
        </a>
      </header>

      <section className="hero page-width" id="product">
        <div className="gallery">
          <div className="main-photo">
            <Image src={product.images[activeImage]} alt={`${product.name} portable speaker`} width={1200} height={1200} sizes="(max-width: 680px) 100vw, 56vw" loading="eager" unoptimized />
            <span className="photo-tag">JUST LANDED <Bn>নতুন পণ্য</Bn></span>
            <span className="photo-count">0{activeImage + 1} <span>/ 03</span></span>
            <div className="photo-caption">
              <span className="caption-line" />
              <span>Sound that moves with you <Bn>আপনার সঙ্গে চলুক গান</Bn></span>
            </div>
          </div>
          <div className="thumbnail-row" aria-label="Product photos">
            {product.images.map((image, index) => (
              <button
                className={`thumbnail${activeImage === index ? " active" : ""}`}
                key={image}
                onClick={() => setActiveImage(index)}
                aria-label={`View product photo ${index + 1}`}
                aria-pressed={activeImage === index}
              >
                <Image src={image} alt="" width={300} height={300} sizes="73px" unoptimized />
              </button>
            ))}
            <a className="video-thumb" href="#demo">
              <span className="video-thumb-icon"><Icon name="play" size={17} /></span>
              <span>Watch demo <Bn>ভিডিও দেখুন</Bn></span>
            </a>
          </div>
        </div>

        <div className="product-copy">
          <p className="eyebrow"><span className="eyebrow-line" /><span>{product.category}<Bn>প্রতিদিনের অডিও, নতুনভাবে</Bn></span></p>
          <h1>Small speaker.<br /><span>Big main-character</span><br />energy.</h1>
          <Bn className="hero-bangla">ছোট্ট স্পিকারে বড়সড় সাউন্ড—গান থাকুক সবসময় আপনার সঙ্গে।</Bn>
          <p className="product-intro">{product.description}</p>
          <Bn className="product-intro-bangla">ছোট্ট স্পিকারে বড়সড় শব্দ। সকাল থেকে রাত—আপনার পছন্দের গান থাকুক সঙ্গে।</Bn>

          <div className="rating-row">
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <span className="rating-text">Loved by music people <Bn>গানপ্রেমীদের পছন্দের</Bn></span>
            <span className="rating-divider" />
            <span className="rating-stock"><span /> In stock <Bn>স্টকে আছে</Bn></span>
          </div>

          <div className="price-row">
            <span className="price">৳{product.price.toLocaleString("en-BD")}</span>
            <span className="old-price">৳{product.oldPrice.toLocaleString("en-BD")}</span>
            <span className="discount">25% OFF <Bn>২৫% ছাড়</Bn></span>
          </div>
          <p className="price-note">Product price · ৳140 delivery charge <Bn>পণ্যের দাম · ডেলিভারি চার্জ ৳১৪০</Bn></p>

          <button className="primary-button" onClick={openCheckout}>
            <span className="button-label">Order yours <Bn>অর্ডার করুন</Bn></span>
            <span className="button-icon"><Icon name="arrow" size={19} /></span>
          </button>
          <p className="button-note"><Icon name="shield" size={15} /><span>Secure checkout · ৳140 delivery charge <Bn>নিরাপদে অর্ডার করুন · ডেলিভারি চার্জ ৳১৪০</Bn></span></p>

          <div className="quick-benefits">
            <div><span className="benefit-icon"><Icon name="truck" size={18} /></span><span>At your door in<br /><b>1–2 business days</b><Bn>১–২ কার্যদিবসের মধ্যে পৌঁছে যাবে</Bn></span></div>
            <div><span className="benefit-icon"><Icon name="headphones" size={18} /></span><span>Need a hand?<br /><b>We’re here to help</b><Bn>সহায়তা লাগলে যোগাযোগ করুন</Bn></span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" id="why-us">
        <div className="trust-inner page-width">
          <span>MADE FOR YOUR EVERYDAY <Bn>প্রতিদিনের ব্যবহারের জন্য</Bn></span>
          <span className="trust-divider" />
          <p><Icon name="truck" size={17} /><span>Nationwide delivery<Bn>সারা দেশে ডেলিভারি</Bn></span></p>
          <span className="trust-divider" />
          <p><Icon name="shield" size={17} /><span>Straight-up service<Bn>বিশ্বস্ত সেবা</Bn></span></p>
          <span className="trust-divider" />
          <p><Icon name="headphones" size={17} /><span>Real human support<Bn>সরাসরি সহায়তা</Bn></span></p>
        </div>
      </section>

      <section className="demo-section page-width" id="demo">
        <div className="demo-copy">
          <p className="eyebrow"><span className="eyebrow-line" /><span>A CLOSER LOOK<Bn>আরও কাছ থেকে দেখুন</Bn></span></p>
          <h2>Hear the little<br />thing <em>roar.</em></h2>
          <Bn className="demo-title-bangla">ছোট্ট স্পিকার, দারুণ আওয়াজ।</Bn>
          <p>Take a closer look at your new everyday speaker. Compact enough to carry, loud enough to make it a moment.</p>
          <Bn className="demo-description-bangla">প্রতিদিনের সঙ্গী স্পিকারটি দেখুন—আকারে ছোট, শব্দে দারুণ।</Bn>
          <button className="text-button" onClick={openCheckout}><span>Make it yours <Bn>আপনারটি অর্ডার করুন</Bn></span><Icon name="arrow" size={18} /></button>
        </div>
        <div className="demo-video">
          <video
            controls
            preload="none"
            poster={product.images[1]}
            aria-label={`${product.name} product video`}
          >
            <source src="https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4" type="video/mp4" />
            Your browser does not support embedded videos.
          </video>
          <span className="video-duration"><Icon name="play" size={12} /><span>PRODUCT PREVIEW <Bn>পণ্যের ভিডিও</Bn></span></span>
        </div>
      </section>

      <section className="closing-banner">
        <div className="closing-inner page-width">
          <div><p>GOOD SOUND. GOOD DAYS. <Bn>ভালো শব্দে সুন্দর দিন</Bn></p><h2>Your next favourite thing is right here.</h2><Bn className="closing-title-bangla">আপনার পরের প্রিয় জিনিসটি এখানেই।</Bn></div>
          <button className="closing-button" onClick={openCheckout}><span>Get SoundPod <Bn>SoundPod অর্ডার করুন</Bn></span><Icon name="arrow" size={18} /></button>
        </div>
      </section>

      <footer className="site-footer page-width">
        <a className="wordmark footer-brand" href="#" aria-label="SecondBD home">
          <span className="brand-mark">2</span>
          <span>Second<span className="brand-accent">BD</span></span>
        </a>
        <span>Thoughtful finds, delivered in Bangladesh. <Bn>পছন্দের পণ্য, পৌঁছে যাবে আপনার ঠিকানায়।</Bn></span>
        <span>© SecondBD</span>
      </footer>

      {checkoutOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCheckoutOpen(false);
        }}>
          <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <button className="modal-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout">
              <Icon name="close" size={20} />
            </button>
            {step === "details" && (
              <>
                <div className="checkout-progress"><span className="current" /><span /><span /></div>
                <p className="eyebrow"><span className="eyebrow-line" /><span>STEP 01 OF 03<Bn>ধাপ ১ / ৩</Bn></span></p>
                <h2 id="checkout-title">Where should we<br />send the good stuff?</h2>
                <Bn className="modal-title-bangla">আপনার অর্ডারটি কোথায় পাঠাব?</Bn>
                <p className="modal-subtitle">Add your delivery details to continue.</p>
                <Bn className="modal-subtitle-bangla">এগিয়ে যেতে ডেলিভারির তথ্য দিন।</Bn>
                <form className="checkout-form" onSubmit={submitDetails}>
                  <label>
                    <span className="field-labels"><span>Your name</span><Bn>আপনার নাম</Bn></span>
                    <input autoComplete="name" name="name" placeholder="e.g. Samira Rahman · যেমন সামিরা রহমান" required value={orderDetails.name} onChange={(event) => setOrderDetails({ ...orderDetails, name: event.target.value })} />
                  </label>
                  <label>
                    <span className="field-labels"><span>Phone number</span><Bn>মোবাইল নম্বর</Bn></span>
                    <input autoComplete="tel" inputMode="tel" name="phone" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" title="Enter a Bangladesh mobile number starting with 01 / ০১ দিয়ে শুরু বাংলাদেশের মোবাইল নম্বর দিন" required value={orderDetails.phone} onChange={(event) => setOrderDetails({ ...orderDetails, phone: event.target.value })} />
                  </label>
                  <label>
                    <span className="field-labels"><span>Full delivery address</span><Bn>সম্পূর্ণ ডেলিভারি ঠিকানা</Bn></span>
                    <textarea autoComplete="street-address" name="address" placeholder="House, road, area · বাড়ি, রোড, এলাকা" required value={orderDetails.address} onChange={(event) => setOrderDetails({ ...orderDetails, address: event.target.value })} />
                  </label>
                  <label>
                    <span className="field-labels"><span>City / district</span><Bn>শহর / জেলা</Bn></span>
                    <input autoComplete="address-level2" name="area" placeholder="e.g. Dhaka · যেমন ঢাকা" required value={orderDetails.area} onChange={(event) => setOrderDetails({ ...orderDetails, area: event.target.value })} />
                  </label>
                  <div className="order-total">
                    <span>{product.name} <small>× 1 · pay on delivery <Bn>পণ্য হাতে পেয়ে দাম দিন</Bn></small></span><b>৳{product.price.toLocaleString("en-BD")}</b>
                    <span>Delivery charge · pay now <Bn>ডেলিভারি চার্জ · এখনই দিন</Bn></span><b>৳{deliveryFee}</b>
                    <span className="total-label">Due now <Bn>এখন দিতে হবে</Bn></span><b className="total-amount">৳{deliveryFee}</b>
                  </div>
                  <button className="primary-button modal-submit" type="submit">
                    <span className="button-label">Continue to payment <Bn>পেমেন্টে এগিয়ে যান</Bn></span><span className="button-icon"><Icon name="arrow" size={19} /></span>
                  </button>
                  <p className="form-footnote"><Icon name="shield" size={14} /><span>Your details are only for delivering this order.<Bn>আপনার তথ্য শুধু পণ্য পৌঁছে দিতে ব্যবহার হবে।</Bn></span></p>
                </form>
              </>
            )}
            {step === "payment" && (
              <>
                <div className="checkout-progress"><span className="complete"><Icon name="check" size={12} /></span><span className="current" /><span /></div>
                <p className="eyebrow"><span className="eyebrow-line" /><span>STEP 02 OF 03<Bn>ধাপ ২ / ৩</Bn></span></p>
                <h2 id="checkout-title">Pay delivery.<br />We’ll take it from here.</h2>
                <Bn className="modal-title-bangla">ডেলিভারি চার্জ দিয়ে অর্ডার নিশ্চিত করুন।</Bn>
                <p className="modal-subtitle">Send the ৳{deliveryFee} delivery charge using your preferred wallet.</p>
                <Bn className="modal-subtitle-bangla">আপনার পছন্দের মোবাইল ওয়ালেট দিয়ে ৳{deliveryFee} ডেলিভারি চার্জ পাঠান।</Bn>
                <form className="checkout-form" onSubmit={submitPayment}>
                  <div className="payment-options" role="group" aria-label="Choose mobile wallet / মোবাইল ওয়ালেট বেছে নিন">
                    {(["bKash", "Nagad"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        className={`payment-option ${method === paymentMethod ? "selected" : ""}`}
                        onClick={() => {
                          setPaymentMethod(method);
                          setPaymentNumberStatus("");
                        }}
                        aria-pressed={method === paymentMethod}
                      >
                        <span className={`wallet-dot ${method.toLowerCase()}`} />
                        <span>{method}</span>
                        <span className="radio-dot" />
                      </button>
                    ))}
                  </div>
                  <div className="payment-instructions">
                    <span className="instruction-number">01</span>
                    <div className="payment-copy">
                      <p>Send <b>৳{deliveryFee}</b> using {paymentMethod} to this personal number:</p>
                      <div className="payment-account-row">
                        <strong className="payment-number">{paymentNumbers[paymentMethod]}</strong>
                        <button className="copy-number-button" type="button" onClick={copyPaymentNumber}>
                          <Icon name="copy" size={14} /><span>Copy<Bn>কপি</Bn></span>
                        </button>
                      </div>
                      <small>Enter the transaction ID below after sending your payment.</small>
                      <Bn className="payment-bangla">এই নম্বরে ১৪০ টাকা পাঠান। পেমেন্টের পর ট্রানজ্যাকশন আইডি দিন।</Bn>
                      <span className="copy-status" role="status" aria-live="polite">{paymentNumberStatus}</span>
                    </div>
                  </div>
                  <label>
                    <span className="field-labels"><span>Transaction ID</span><Bn>ট্রানজ্যাকশন আইডি</Bn></span>
                    <input name="transaction-id" placeholder="Enter the ID after payment · পেমেন্টের পর আইডি লিখুন" required value={transactionId} onChange={(event) => setTransactionId(event.target.value)} />
                  </label>
                  {!paymentNumbers[paymentMethod] && <p className="configuration-note">Checkout can’t be completed until the seller adds a verified {paymentMethod} number.</p>}
                  <button className="primary-button modal-submit" type="submit" disabled={!paymentNumbers[paymentMethod].trim() || !transactionId.trim()}>
                    <span className="button-label">I’ve paid — confirm order <Bn>পেমেন্ট করেছি — অর্ডার নিশ্চিত করুন</Bn></span><span className="button-icon"><Icon name="arrow" size={19} /></span>
                  </button>
                  <button className="back-button" type="button" onClick={() => setStep("details")}>← Back to delivery details <Bn>ডেলিভারি তথ্যে ফিরে যান</Bn></button>
                </form>
              </>
            )}
            {step === "ready" && (
              <div className="confirmation">
                <span className="confirmation-icon"><Icon name="check" size={27} /></span>
                <p className="eyebrow"><span className="eyebrow-line" /><span>STEP 03 OF 03<Bn>ধাপ ৩ / ৩</Bn></span></p>
                <h2 id="checkout-title">Thanks, {orderDetails.name.split(" ")[0]}.</h2>
                <Bn className="modal-title-bangla">ধন্যবাদ, {orderDetails.name.split(" ")[0]}।</Bn>
                <p className="modal-subtitle">Your order request is ready. We’ll verify your payment and call you at {orderDetails.phone} to confirm delivery.</p>
                <Bn className="modal-subtitle-bangla">আপনার অর্ডারটি প্রস্তুত। পেমেন্ট যাচাই করে ডেলিভারি নিশ্চিত করতে আমরা {orderDetails.phone} নম্বরে ফোন করব।</Bn>
                <div className="eta-card"><Icon name="truck" size={20} /><span>Expected delivery<br /><b>Within 1–2 business days</b><Bn>১–২ কার্যদিবসের মধ্যে</Bn></span></div>
                {whatsAppUrl ? (
                  <a className="primary-button modal-submit whatsApp-order" href={`${whatsAppUrl}?text=${encodeURIComponent(`Hi SecondBD, I've placed an order for ${product.name}.\nName / নাম: ${orderDetails.name}\nPhone / ফোন: ${orderDetails.phone}\nAddress / ঠিকানা: ${orderDetails.address}, ${orderDetails.area}\nPayment method / পেমেন্ট: ${paymentMethod}\nTransaction ID / ট্রানজ্যাকশন আইডি: ${transactionId}`)}`} target="_blank" rel="noreferrer">
                    <span className="button-label">Send order details on WhatsApp <Bn>অর্ডারের তথ্য হোয়াটসঅ্যাপে পাঠান</Bn></span><span className="button-icon"><Icon name="arrow" size={19} /></span>
                  </a>
                ) : (
                  <p className="configuration-note">To send this order to the seller, configure the WhatsApp number before launch.</p>
                )}
                <button className="back-button" type="button" onClick={() => setCheckoutOpen(false)}>Back to the store <Bn>দোকানে ফিরে যান</Bn></button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
