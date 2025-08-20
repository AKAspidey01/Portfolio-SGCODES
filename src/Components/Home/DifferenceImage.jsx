import React from 'react';
import { ReactCompareSlider , ReactCompareSliderImage } from 'react-compare-slider';
import JapanOld from '../../assets/images/japan-old-compare.png';
import JapanNew from '../../assets/images/japan-new-compare.png';

const DifferenceImage = () => {
  return (
    <div className="sec-10-tab-1-content">
        <div className="tab-1-content-inner overflow-hidden">
          <ReactCompareSlider
            boundsPadding={0}
            itemOne={<ReactCompareSliderImage alt="Image one" src={JapanOld}/>}
            itemTwo={<ReactCompareSliderImage alt="Image two" src={JapanNew}/>}
            keyboardIncrement="5%"
            position={50}
            style={{
                height: '596px',
                width: '90%',
                borderRadius: '20px',
                marginLeft: 'auto',
                marginRight: 'auto'
            }}
            />
        </div>
    </div>
  )
}

export default DifferenceImage