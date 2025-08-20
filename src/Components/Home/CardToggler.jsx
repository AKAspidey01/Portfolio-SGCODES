import React , { useEffect , useState} from "react";
import MasterCard from '../../assets/images/master-card.png';
import CardChip from '../../assets/images/card-chip.png';
import CardBg from '../../assets/images/card-bg.png';

const CardToggler = () => {


  const [cardToggle , setCardToggle] = useState(false);
  const [cardNumberVal , setCardNumberVal] = useState('');
  const [cardNameVal , setCardNameVal] = useState('');
  const [cardMonthVal , setCardMonthVal] = useState('');
  const [cardYearVal , setCardYearVal] = useState('');
  const [cardCVVal , setCardCVVal] = useState('');


  
  const numbersOnlyInput = (e) => {
    var key = e.key;
    var regex = /[0-9]|\./;
    if (!regex.test(key)) {
      e.preventDefault();
    }
    else {
      console.log("You pressed a key: " + key);
    }
  }


  const handleInputStepper = (event) => {
    const inputValue = event.target.value;
    const numericValue = inputValue.replace(/\D/g, '');
    let formattedValue = '';
    for (let i = 0; i < numericValue.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formattedValue += '-';
      }
      formattedValue += numericValue[i];
    }
    event.target.value = formattedValue;
    setCardNumberVal(formattedValue)
  };

  const handleInputName = (data) => {
    setCardNameVal(data.target.value);
    if(cardNameVal && cardNumberVal && cardMonthVal && cardYearVal) {
      setCardToggle(true)
    }else {
      setCardToggle(false)
    }
  }

  const handleInputMonth = (data) => {
    setCardMonthVal(data.target.value);
    if(cardNameVal && cardNumberVal && cardMonthVal && cardYearVal) {
      setCardToggle(true)
    }else {
      setCardToggle(false)
    }
  }

  const handleInputYear = (data) => {
    setCardYearVal(data.target.value);
    if(cardNameVal && cardNumberVal && cardMonthVal && cardYearVal) {
      setCardToggle(true)
    }else {
      setCardToggle(false)
    }
  }

  const handleInputCvv = (data) => {
    setCardCVVal(data.target.value);
  }


  return (
    <div className="charts-section rounded-3xl overflow-hidden bg-white">
      <div className="charts-inner-section">
        <div className="grid grid-cols-9">
          <div className="col-span-3 left-card-form-section">
            <div className="card-form-inner p-8 border-r border-homeblack border-opacity-20">
              <form>
                <div className="card-form-inner flex flex-col gap-7">
                  <div className="card-name-section card-input-blocks">
                    <div className="card-name-lable mb-1">
                      <p className="font-Manrope text-base font-semibold text-homeblack">
                        Name On Card
                      </p>
                    </div>
                    <div className="card-name-input">
                      <input
                        type="text"
                        placeholder="Example"
                        onKeyUp={(e) => handleInputName(e)}
                        name=""
                        className="w-full outline-none border border-homeblack border-opacity-40 rounded-lg font-bold text-xl font-Manrope py-2 px-5 break-words"
                        maxLength={22}
                        id=""
                      />
                    </div>
                  </div>
                  <div className="card-number-section card-input-blocks">
                    <div className="card-name-lable mb-1">
                      <p className="font-Manrope text-base font-semibold text-homeblack">
                        Card Number
                      </p>
                    </div>
                    <div className="card-name-input">
                      <input
                        placeholder="4444XXXX4444XXXX"
                        onChange={handleInputStepper}
                        type="text"
                        name=""
                        className="w-full outline-none border border-homeblack border-opacity-40 rounded-lg font-bold text-xl font-Manrope py-2 px-5"
                        id=""
                        maxLength={19}
                        minLength={19}
                      />
                    </div>
                  </div>
                  <div className="card-date-section card-input-blocks">
                    <div className="card-name-lable mb-1">
                      <p className="font-Manrope text-base font-semibold text-homeblack">
                        Expiry Date
                      </p>
                    </div>
                    <div className="splitted-date-input flex items-center gap-3">
                      <div className="card-name-input">
                        <input
                          onKeyPress={(e) => numbersOnlyInput(e)}
                          onKeyUp={(e) => handleInputMonth(e)}
                          placeholder="MM"
                          type="text"
                          name=""
                          className="w-full outline-none border border-homeblack border-opacity-40 rounded-lg font-bold text-xl font-Manrope py-2 px-5"
                          id=""
                          maxLength={2}
                          minLength={2}
                        />
                      </div>
                      <div className="card-name-input">
                        <input
                          onKeyPress={(e) => numbersOnlyInput(e)}
                          onKeyUp={(e) => handleInputYear(e)}
                          placeholder="YY"
                          type="text"
                          name=""
                          className="w-full outline-none border border-homeblack border-opacity-40 rounded-lg font-bold text-xl font-Manrope py-2 px-5"
                          id=""
                          maxLength={2}
                          minLength={2}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="card-cvv-section card-input-blocks">
                    <div className="card-name-lable mb-1">
                      <p className="font-Manrope text-base font-semibold text-homeblack">
                        CVV
                      </p>
                    </div>
                    <div className="card-name-input">
                      <input
                        onKeyPress={(e) => numbersOnlyInput(e)}
                        onKeyUp={(e) => handleInputCvv(e)}
                        placeholder="123"
                        type="text"
                        name=""
                        className="w-full outline-none border border-homeblack border-opacity-40 rounded-lg font-bold text-xl font-Manrope py-2 px-5"
                        id=""
                        pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                        maxLength={3}
                        minLength={3}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-span-6 right-card-flipper-section">
            <div className="card-fliper h-full flex items-center justify-center relative">
              <div className="card-flipper-inner">
                <div className={`flip-card ${cardToggle ? "activeCard" : ""}`}>
                  <div className="flip-card-inner ">
                    <div className="flip-card-front">
                      <div className="inner-card-details flex flex-col justify-between h-full">
                        <div className="top-card-images-sec flex items-center justify-between">
                          <div className="top-cardtype-image flex items-center gap-2">
                            <div className="master-image-logo">
                              <img src={MasterCard} className="w-12" alt="" />
                            </div>
                            <div className="master-card-text">
                              <p className="font-Manrope text-white">
                                Master Card
                              </p>
                            </div>
                          </div>
                          <div className="right-chipper-sec">
                            <img src={CardChip} className="w-16" alt="" />
                          </div>
                        </div>
                        <div className="card-bottom-section-details">
                          <div className="card-number-disp">
                            <p className="text-white font-Manrope">
                              Card Number
                            </p>
                            <p className="font-Manrope font-bold text-white text-[22px]">
                              {cardNumberVal
                                ? cardNumberVal
                                : "4242-XXXX-XXXX-2424"}
                            </p>
                          </div>
                          <div className="card-date-name-displayer flex items-center justify-between mt-4">
                            <div className="left-name-displayer w-3/4">
                              <p className="font-Manrope text-white text-xl break-words">
                                {cardNameVal ? cardNameVal : "Name on Card"}
                              </p>
                            </div>
                            <div className="total-date-disp w-1/4">
                              <p className="text-white font-Manrope text-xl">
                                {cardMonthVal ? cardMonthVal : "MM"} /{" "}
                                {cardYearVal ? cardYearVal : "YY"}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flip-card-back relative">
                      <div className="back-cvv-section">
                        <div className="white-strip w-full h-14 bg-white absolute top-14 left-0 shadow-xl flex items-center justify-end px-5">
                          <div className="cvv-outer-para bg-homeblack py-2 px-5 rounded-full w-fit ">
                            <p className="font-Manrope font-bold text-xl text-white">
                              {cardCVVal ? cardCVVal : "CVV"}
                            </p>
                          </div>
                        </div>
                        <div className="bottom-cardtype-image flex items-center gap-2 absolute right-5 bottom-5">
                          <div className="master-image-logo">
                            <img src={MasterCard} className="w-12" alt="" />
                          </div>
                          <div className="master-card-text">
                            <p className="font-Manrope text-white">
                              Master Card
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bottom-buttons-part flex items-center justify-between absolute w-full bottom-7 px-10 left-0">
                  <div className="left-toggle-button">
                    <button type="button" onClick={() => setCardToggle(false)}>
                      <div className="left-button-inner flex items-center gap-3">
                        <div className="left-icon-btn">
                          <i className="bi bi-arrow-left text-xl text-homeblack"></i>
                        </div>
                        <div className="left-text-btn">
                          <p className="font-Manrope font-bold text-xl text-homeblack">
                            Front View
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                  <div className="right-toggle-button">
                    <button type="button" onClick={() => setCardToggle(true)}>
                      <div className="right-button-inner flex items-center gap-3">
                        <div className="right-text-btn">
                          <p className="font-Manrope font-bold text-xl text-homeblack">
                            Back View
                          </p>
                        </div>
                        <div className="right-icon-btn">
                          <i className="bi bi-arrow-right text-xl text-homeblack"></i>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardToggler;
