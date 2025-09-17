import { GoChevronLeft } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { group } from "../constans";
import filter from '../assets/images/filter.svg'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from '../components/ui/dropdown-menu'
import { useState } from "react";
import DarkChart from "../components/Chart1";

const MyBudget = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState(null); 

  return (
    <div className="w-full pb-20 bg-black pt-6 px-5 text-white">
      <DropdownMenu>
        <div className='flex items-center w-full justify-between mb-8'>
          <div
            className='w-8 h-8 cursor-pointer rounded-full flex items-center justify-center bg-[#252626]'
            onClick={() => navigate(-1)}
          >
            <GoChevronLeft className='text-white w-5 h-5'/>
          </div>

          <p className='text-white text-[16px] flex-1 text-center font-medium'>
            Your cards
          </p>
          <DropdownMenuTrigger asChild>
            <div className='w-16   h-8 cursor-pointer rounded-full flex items-center justify-center bg-[#252626] px-2'>
              {selectedFilter ? (
                <span className="text-white text-sm">{selectedFilter}</span>
              ) : (
                <img className='text-white w-5 h-5' src={filter} alt="" />
              )}
            </div>
          </DropdownMenuTrigger>
        </div>


        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setSelectedFilter("Month")}>Month</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSelectedFilter("Year")}>Year</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSelectedFilter("Day")}>Day</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSelectedFilter("Week")}>Week</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

  
      <div className="bg-[#212121] rounded-[30px] h-[88px] py-5 px-6 flex items-center justify-between mb-6">
        <div>
          <h2 className="text-[21px] leading-6 font-semibold mb-1">$1,345</h2>
          <p className="text-white leading-4 text-[12px]">September send $2,010</p>
        </div>
        <p className="text-white leading-4 text-[12px]">June, 2020</p>
      </div>
      <DarkChart/>


      <div className="w-10 h-1.5 bg-gray-500 rounded-full mx-auto mb-4" />
      <div className="bg-[#1C1C1E] rounded-xl p-4 space-y-4">
        <h3 className="text-white text-[21px] leading-6">June 15, 2020</h3>

        <div>
          {group && group.map((item, idx) => (
            <div key={idx} className="flex items-start py-2 justify-between">
              <div className="flex items-center gap-x-3">
                <img className="w-8 h-8" src={item.imgulr} alt="" />
                <div>
                  <p className="text-[16px] leading-5">{item.num}</p>
                  <p className="text-[#79767D] text-sm">{item.title}</p>
                </div>
              </div>
              <p className="text-[16px]">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyBudget;
