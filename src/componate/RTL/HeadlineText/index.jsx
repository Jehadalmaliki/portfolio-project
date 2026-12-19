import React from 'react'
import TextSpan from './TextSpan';

import './styles.css'
export default function HText() {
    const sentenceH = "Jehad Almuliki".split("");

    return (
    <div className='HText'>
       
                    {sentenceH.map((letter, index) => {
                        return (
                            <TextSpan  key={index} childern= {letter }
                            
                        />
            
                          
                      )
                    })}
                </div>
              
            )

}
