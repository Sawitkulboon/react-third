import React from 'react'
import { useState } from 'react'

export default function PageE() {
    const [money, setMoney] = useState('')
    const [people, setPeople] = useState('')
    const [moneyShare, setMoneyShare] = useState(0.00)
    const handleCalMoneyShareClick = () => {
        //Validate
        if (money == '' || people == '') {
            alert('กรุณาป้อนข้อมูลให้ครบ')

            if (people == 0)
                alert('กรุณาป้อนคนใหม่')
            return
        }
        alert('Hello')
        //คำนวณ
        let result = parseFloat(money) / parseInt(people)
        //setMoneyShare(result.toFixed(2))
        setMoneyShare(result.toLocaleString("th-TH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2

        }))
    }

    const handleCancelClick = () => {
        setMoney('')
        setPeople('')
        setMoneyShare(0.00)
    }

    return (
        <div className='w-8/12 mx-auto border rounded
    border-gray-200 p-5 mt-20 shadow-xl flex flex-col'>
            <h1 className='mx-auto text-2xl font-bold
             mb-5 text-blue-600'>
                Money share
            </h1>
            <label>ป้อนเงิน</label>
            <input type="number" value={money}
                onChange={(e) => { setMoney(e.target.value) }}
                className='border rounded p-2' />
            <label>ป้อนคน</label>
            <input type="number" value={people}
                onChange={(e) => { setPeople(e.target.value) }}
                className='border rounded p-2' />
            <button onClick={handleCalMoneyShareClick} className='p-2 bg-green-500 mt-5 rounded text-white '>
                คำนวณ
            </button>
            <button onClick={handleCancelClick} className='p-2 bg-red-500 mt-5 rounded text-white '>
                ยกเลิก
            </button>
            <h1 onClick={handleCalMoneyShareClick} className='mx-auto text-2xl font-bold mt-5 text-red-600'>
                {moneyShare}
            </h1>

        </div>

    )

}
