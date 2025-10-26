import React from 'react'
import { Frown, ImportIcon } from 'lucide-react'
import { useState } from 'react'

export default function PageG() {
    const [fullname, setFullname] = useState('');
    const [age, setAge] = useState(0);
    const [gender, setGender] = useState('');
    const [prowince, setProwince] = useState('');
    const [shadowPrpfile, setShadowProfile] = useState(????);

    const handleShowProfileClick = () => {
        let profile = `ชื่อ-สกุล: ${fullname} , อายุ: ${age} , เพศ: ${gender} , จังหวัด: ${prowince}`
        shadowPrpfile{ profile }
    }
    return (
        <div className='w-8/12 mx-auto border rounded
    border-gray-200 p-5 mt-20 shadow-xl flex flex-col'>
            <h1 className='mx-auto text-2xl font-bold
             mb-5 text-blue-600'></h1>
            <label>ป้อนฃื่อ-สกุล</label>
            <input value={fullname} onChange={(e) => (setFullname(e.target.value))} type="text"
                className='border rounded p-2' />
            <label>
                ป้อนอายุ
            </label>
            <input value={age} onChange={(e) => (setAge(e.target.value))} type="number"
                className='border rounded p-2' />

            <button className='p-2 bg-green-500 mt-5 rounded text-white '>
                บันทึกข้อมูล
            </button>
            <button className='p-2 bg-red-500 mt-5 rounded text-white '>
                ยกเลิก
            </button>
            <div>
                <label>เลือกเพศ</label>
                <input type="radio" value="ชาย" name='m' />ชาย
                <input type="radio" value="หญิง" name='f' />หญิง
                <input type="radio" value="LGBTQ+" name='l' />LGBTQ+
            </div>
            <label>

                เลือกจังหวัด
            </label>
            <select value={prowince} onChange={(e) => (setProwince(e.target.value))} name="prowince" id="prowince" className='border rounded'>
                <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
                <option value="เชียงใหม่">เชียงใหม่</option>
                <option value="ชลบุรี">ชลบุรี</option>
                <option value="ขอนแก่น">ขอนแก่น</option>
                <option value="สงขลา">สงขลา</option>
            </select>
            <button className='bg-green-600 hover:bg-amber-600'>
                แสดงข้อมูล
            </button>
            <h1 className='text-center text-red-700 mt-5 font-bold'>
                {shadowPrpfile}
            </h1>

        </div>
    )
}
