import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg'/>
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1 className='mb-3'>Largest stock broker in India</h1>
                    <p className='mb-5' >2 Million+ zerodha client contributed to over 15% of all stock transaction in the world volumes in India daily by trading and investing</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li className='mb-2'>Future and Options</li>
                                <li className='mb-2'>Comodity derivatives</li>
                                <li className='mb-2'>Currency derivatives</li>
                            </ul>
                    </div>
                        <div className='col-6'>
                            <ul>  
                                <li className='mb-2'>Stocks & IPOs</li>
                                <li className='mb-2'>Direct mutual funds</li>
                                <li className='mb-2'>Bonds and Govt. securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' style={{width:"80%"}}/>
                </div>
            </div>
        </div>

     );
}

export default Awards;