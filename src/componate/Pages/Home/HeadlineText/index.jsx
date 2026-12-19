import React from 'react'
import TextSpan from './TextSpan';
import { useLang, useT } from "../../../../i18n";

import './styles.css'
export default function HText() {
    const { name } = useT().hero;
    // Arabic letters join up, so the Arabic name stays in one piece.
    const sentenceH = useLang() === "ar" ? [name] : name.split("");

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
