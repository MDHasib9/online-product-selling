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
      setPaymentNumberStatus(`${paymentMethod} number copied`);
    } catch {
      setPaymentNumberStatus("Copy unavailable. Please select and copy the number.");
    }
  }

  return (
    <main>
      <div className="announcement">
        <span>Simple, flat delivery charge: ৳140</span>
        <span className="announcement-separator">•</span>
        <span className="announcement-bangla" lang="bn">সারাদেশে ডেলিভারি</span>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" aria-label="SecondBD home">
          <span className="brand-mark">2</span>
          <span>Second<span className="brand-accent">BD</span></span>
        </a>
        <nav className="header-links" aria-label="Main navigation">
          <a href="#product">The product</a>
          <a href="#why-us">Why SecondBD</a>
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
          <span className="support-number">{sellerPhone}</span>
        </a>
      </header>

      <section className="hero page-width" id="product">
        <div className="gallery">
          <div className="main-photo">
            <Image src={product.images[activeImage]} alt={`${product.name} portable speaker`} width={1200} height={1200} sizes="(max-width: 680px) 100vw, 56vw" loading="eager" unoptimized />
            <span className="photo-tag">JUST LANDED</span>
            <span className="photo-count">0{activeImage + 1} <span>/ 03</span></span>
            <div className="photo-caption">
              <span className="caption-line" />
              <span>Sound that moves with you</span>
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
              <span>Watch demo</span>
            </a>
          </div>
        </div>

        <div className="product-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{product.category}</p>
          <h1>Small speaker.<br /><span>Big main-character</span><br />energy.</h1>
          <p className="product-intro">{product.description}</p>

          <div className="rating-row">
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <span className="rating-text">Loved by music people</span>
            <span className="rating-divider" />
            <span className="rating-stock"><span /> In stock</span>
          </div>

          <div className="price-row">
            <span className="price">৳{product.price.toLocaleString("en-BD")}</span>
            <span className="old-price">৳{product.oldPrice.toLocaleString("en-BD")}</span>
            <span className="discount">25% OFF</span>
          </div>
          <p className="price-note">Product price · ৳140 delivery charge</p>

          <button className="primary-button" onClick={openCheckout}>
            <span>Order yours</span>
            <span className="button-icon"><Icon name="arrow" size={19} /></span>
          </button>
          <p className="button-note"><Icon name="shield" size={15} /> Secure checkout <span>·</span> ৳140 delivery charge</p>

          <div className="quick-benefits">
            <div><span className="benefit-icon"><Icon name="truck" size={18} /></span><span>At your door in<br /><b>1–2 business days</b></span></div>
            <div><span className="benefit-icon"><Icon name="headphones" size={18} /></span><span>Need a hand?<br /><b>We’re here to help</b></span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" id="why-us">
        <div className="trust-inner page-width">
          <span>MADE FOR YOUR EVERYDAY</span>
          <span className="trust-divider" />
          <p><Icon name="truck" size={17} /> Nationwide delivery</p>
          <span className="trust-divider" />
          <p><Icon name="shield" size={17} /> Straight-up service</p>
          <span className="trust-divider" />
          <p><Icon name="headphones" size={17} /> Real human support</p>
        </div>
      </section>

      <section className="demo-section page-width" id="demo">
        <div className="demo-copy">
          <p className="eyebrow"><span className="eyebrow-line" />A CLOSER LOOK</p>
          <h2>Hear the little<br />thing <em>roar.</em></h2>
          <p>Take a closer look at your new everyday speaker. Compact enough to carry, loud enough to make it a moment.</p>
          <button className="text-button" onClick={openCheckout}>Make it yours <Icon name="arrow" size={18} /></button>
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
          <span className="video-duration"><Icon name="play" size={12} /> PRODUCT PREVIEW</span>
        </div>
      </section>

      <section className="closing-banner">
        <div className="closing-inner page-width">
          <div><p>GOOD SOUND. GOOD DAYS.</p><h2>Your next favourite thing is right here.</h2></div>
          <button className="closing-button" onClick={openCheckout}>Get SoundPod <Icon name="arrow" size={18} /></button>
        </div>
      </section>

      <footer className="site-footer page-width">
        <a className="wordmark footer-brand" href="#" aria-label="SecondBD home">
          <span className="brand-mark">2</span>
          <span>Second<span className="brand-accent">BD</span></span>
        </a>
        <span>Thoughtful finds, delivered in Bangladesh.</span>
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
                <p className="eyebrow"><span className="eyebrow-line" />STEP 01 OF 03</p>
                <h2 id="checkout-title">Where should we<br />send the good stuff?</h2>
                <p className="modal-subtitle">Add your delivery details to continue.</p>
                <form className="checkout-form" onSubmit={submitDetails}>
                  <label>
                    Your name
                    <input autoComplete="name" name="name" placeholder="e.g. Samira Rahman" required value={orderDetails.name} onChange={(event) => setOrderDetails({ ...orderDetails, name: event.target.value })} />
                  </label>
                  <label>
                    Phone number
                    <input autoComplete="tel" inputMode="tel" name="phone" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" title="Enter a Bangladesh mobile number starting with 01" required value={orderDetails.phone} onChange={(event) => setOrderDetails({ ...orderDetails, phone: event.target.value })} />
                  </label>
                  <label>
                    Full delivery address
                    <textarea autoComplete="street-address" name="address" placeholder="House, road, area..." required value={orderDetails.address} onChange={(event) => setOrderDetails({ ...orderDetails, address: event.target.value })} />
                  </label>
                  <label>
                    City / district
                    <input autoComplete="address-level2" name="area" placeholder="e.g. Dhaka" required value={orderDetails.area} onChange={(event) => setOrderDetails({ ...orderDetails, area: event.target.value })} />
                  </label>
                  <div className="order-total">
                    <span>{product.name} <small>× 1 · pay on delivery</small></span><b>৳{product.price.toLocaleString("en-BD")}</b>
                    <span>Delivery charge · pay now</span><b>৳{deliveryFee}</b>
                    <span className="total-label">Due now</span><b className="total-amount">৳{deliveryFee}</b>
                  </div>
                  <button className="primary-button modal-submit" type="submit">
                    <span>Continue to payment</span><span className="button-icon"><Icon name="arrow" size={19} /></span>
                  </button>
                  <p className="form-footnote"><Icon name="shield" size={14} /> Your details are only for delivering this order.</p>
                </form>
              </>
            )}
            {step === "payment" && (
              <>
                <div className="checkout-progress"><span className="complete"><Icon name="check" size={12} /></span><span className="current" /><span /></div>
                <p className="eyebrow"><span className="eyebrow-line" />STEP 02 OF 03</p>
                <h2 id="checkout-title">Pay delivery.<br />We’ll take it from here.</h2>
                <p className="modal-subtitle">Send the ৳{deliveryFee} delivery charge using your preferred wallet.</p>
                <form className="checkout-form" onSubmit={submitPayment}>
                  <div className="payment-options" role="group" aria-label="Choose mobile wallet">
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
                          <Icon name="copy" size={14} /> Copy
                        </button>
                      </div>
                      <small>Enter the transaction ID below after sending your payment.</small>
                      <span className="payment-bangla" lang="bn">পেমেন্টের পর ট্রানজ্যাকশন আইডি দিন।</span>
                      <span className="copy-status" role="status" aria-live="polite">{paymentNumberStatus}</span>
                    </div>
                  </div>
                  <label>
                    Transaction ID
                    <input name="transaction-id" placeholder="Enter the ID after sending payment" required value={transactionId} onChange={(event) => setTransactionId(event.target.value)} />
                  </label>
                  {!paymentNumbers[paymentMethod] && <p className="configuration-note">Checkout can’t be completed until the seller adds a verified {paymentMethod} number.</p>}
                  <button className="primary-button modal-submit" type="submit" disabled={!paymentNumbers[paymentMethod].trim() || !transactionId.trim()}>
                    <span>I’ve paid — confirm order</span><span className="button-icon"><Icon name="arrow" size={19} /></span>
                  </button>
                  <button className="back-button" type="button" onClick={() => setStep("details")}>← Back to delivery details</button>
                </form>
              </>
            )}
            {step === "ready" && (
              <div className="confirmation">
                <span className="confirmation-icon"><Icon name="check" size={27} /></span>
                <p className="eyebrow"><span className="eyebrow-line" />STEP 03 OF 03</p>
                <h2 id="checkout-title">Thanks, {orderDetails.name.split(" ")[0]}.</h2>
                <p className="modal-subtitle">Your order request is ready. We’ll verify your payment and call you at {orderDetails.phone} to confirm delivery.</p>
                <div className="eta-card"><Icon name="truck" size={20} /><span>Expected delivery<br /><b>Within 1–2 business days</b></span></div>
                {whatsAppUrl ? (
                  <a className="primary-button modal-submit whatsApp-order" href={`${whatsAppUrl}?text=${encodeURIComponent(`Hi SecondBD, I've placed an order for ${product.name}.\nName: ${orderDetails.name}\nPhone: ${orderDetails.phone}\nAddress: ${orderDetails.address}, ${orderDetails.area}\nPayment method: ${paymentMethod}\nTransaction ID: ${transactionId}`)}`} target="_blank" rel="noreferrer">
                    <span>Send order details on WhatsApp</span><span className="button-icon"><Icon name="arrow" size={19} /></span>
                  </a>
                ) : (
                  <p className="configuration-note">To send this order to the seller, configure the WhatsApp number before launch.</p>
                )}
                <button className="back-button" type="button" onClick={() => setCheckoutOpen(false)}>Back to the store</button>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
