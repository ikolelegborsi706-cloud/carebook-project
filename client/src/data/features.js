
import { FaSearch } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { AiOutlineSafety } from "react-icons/ai";
import { CiCalendar } from "react-icons/ci";

export const FEATURES = [
    {
        id: "1",
        Icon: FaSearch,
        title: "Find a verify doctor",
        tone: "green",
        description: "Every doctor gives their MDCN license Member, and our  approves them before they appear in search.",
    },
     {
        id: "2",
        Icon: CiCalendar,
        title: "Book a real open slot",
        tone: "coral",
        description: "Doctors publish their own hours. A slot can only ever be booked once, and you see which times are taken.",
    },
    {
        id: "3",
        Icon: AiOutlineSafety,
        title: "Pay safely, get confirmed",
        tone: "blue",
        description: "You pay through Paystack. We confirm your booking only after Paystack tells our server the payment worked."
    },
]
