import Card from "./components/Card"


const cards = [
  {
    img: "https://imgs.search.brave.com/82BvsLcQOn_NbQlIh8s2nYpZEWPlOwtGeKp8KyjyY1Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjEv/NDk2LzA5Ni9zbWFs/bC9nb29nbGUtc3lt/Ym9sLWxvZ28tZGVz/aWduLWlsbHVzdHJh/dGlvbi13aXRoLWJs/YWNrLWJhY2tncm91/bmQtZnJlZS12ZWN0/b3IuanBn",
    company: "Google",
    days: "2 days ago",
    position: "Frontend Developer",
    type1: "Full Time",
    type2: "Mid Level",
    pay: "$90/hr",
    location: "Bengaluru, India"
  },
  {
    img: "https://imgs.search.brave.com/a_tuOXeNwRYT7hEv0RSn7NmRFn2IpgR0QTpAb78poXc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZnJlZXBuZ2xvZ29z/LmNvbS91cGxvYWRz/L3R3aXR0ZXItbG9n/by1wbmcvdHdpdHRl/ci1sb2dvLWluLWJs/dWUtY2lyY2xlLWRl/c2lnbi10d2l0dGVy/LWljb24tMTUucG5n",
    company: "Twitter",
    days: "1 week ago",
    position: "Backend Engineer",
    type1: "Full Time",
    type2: "Senior Level",
    pay: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    img: "https://imgs.search.brave.com/__2r83edXjH26MUNaK5Z4WSqTve34HwkVc_5iNJkjiI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LW5ldGZsaXgtbG9n/by1pY29uLXN2Zy1k/b3dubG9hZC1wbmct/NzIyNzIzLnBuZz9m/PXdlYnAmdz0yNTY",
    company: "Netflix",
    days: "3 days ago",
    position: "Product Designer",
    type1: "Contract",
    type2: "Mid Level",
    pay: "$100/hr",
    location: "Delhi, India"
  },
  {
    img: "https://imgs.search.brave.com/yQDQt2FkloIYigzwri4CYYiD4pIZHbJdHEt0-B0gDWo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDYv/ODkyLzY4Mi9zbWFs/bC9taWNyb3NvZnQt/bG9nby1pY29uLWVk/aXRvcmlhbC1mcmVl/LXZlY3Rvci5qcGc",
    company: "Microsoft",
    days: "4 days ago",
    position: "Cloud Architect",
    type1: "Full Time",
    type2: "Senior Level",
    pay: "$140/hr",
    location: "Chennai, India"
  },
  {
    img: "https://imgs.search.brave.com/VSvIYaXuQ_7R9iNUXAyJPmO277l25-EqANpIGjhZrnk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDUv/OTM0LzIyNS9zbWFs/bC9pbnN0YWdyYW0t/bG9nby1pY29uLXRy/YW5zcGFyZW50LWJh/Y2tncm91bmQtZnJl/ZS1wbmcucG5n",
    company: "Instagram",
    days: "6 days ago",
    position: "Mobile App Developer",
    type1: "Full Time",
    type2: "Junior Level",
    pay: "$70/hr",
    location: "Pune, India"
  },
  {
    img: "https://imgs.search.brave.com/8XqvKKhsssdS3tVhUgF8bgFtnSl7ux-Sllz2plR04VM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzMyLzIvcGF5cGFs/LWxvZ28tcG5nX3Nl/ZWtsb2dvLTMyMjc0/My5wbmc",
    company: "PayPal",
    days: "1 day ago",
    position: "Security Engineer",
    type1: "Part Time",
    type2: "Senior Level",
    pay: "$130/hr",
    location: "Kolkata, India"
  },
  {
    img: "https://imgs.search.brave.com/eFYlgqqD0zfwUEskV_eYg48bGpf5qj0CJFND_r7H-D4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE3LzEx/L1Nwb3RpZnktTG9n/by0yMDE1LTUwMHgy/ODEucG5n",
    company: "Spotify",
    days: "8 hours ago",
    position: "UI Engineer",
    type1: "Contract",
    type2: "Mid Level",
    pay: "$85/hr",
    location: "Jaipur, India"
  },
  {
    img: "https://imgs.search.brave.com/DDeFeFuS7mE0LNchzCQ1k7vShJacroNxRVNF4xJKcGg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4z/ZC5pY29uc2NvdXQu/Y29tLzNkL2ZyZWUv/dGh1bWIvZnJlZS10/dW1ibHItM2QtaWNv/bi1kb3dubG9hZC1p/bi1wbmctYmxlbmQt/ZmJ4LWdsdGYtZmls/ZS1mb3JtYXRzLS1s/b2dvLXNvY2lhbC1t/ZWRpYS1wYWNrLWxv/Z29zLWljb25zLTY0/OTEwMjQucG5nP2Y9/d2VicA",
    company: "Tumblr",
    days: "5 days ago",
    position: "Content Strategist",
    type1: "Part Time",
    type2: "Junior Level",
    pay: "$55/hr",
    location: "Lucknow, India"
  },
  {
    img: "https://imgs.search.brave.com/G4fmcAaAootV6KfWEAS-LTVIEyfMC0tB3CXP9PU45Zs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMi8w/OS8xOC8xOC80MC9h/cHBsZS1sb2dvLTc0/NjM3OTVfNjQwLnBu/Zw",
    company: "Apple",
    days: "2 weeks ago",
    position: "iOS Developer",
    type1: "Full Time",
    type2: "Senior Level",
    pay: "$150/hr",
    location: "Bengaluru, India"
  },
  {
    img: "https://imgs.search.brave.com/mOhKkr2E43lqETY3Ker_NN8CdP_dE-lSssUvMWWdryI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzk0LzUxLzg5/LzM2MF9GXzI5NDUx/ODk0MF9GQmZ3Wncz/MEhuV0JWOXB6RHA2/RUV2OXUxODVKTDZY/US5qcGc",
    company: "Amazon",
    days: "5 days ago",
    position: "Senior UI/UX Designer",
    type1: "Part Time",
    type2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  }
];


const App = () => {
  return (
    <>
    <div className="parent">
    {cards.map((item, index) => {
      return(
        <Card key={index} img={item.img} company={item.company} days={item.days} position={item.position} type1={item.type1} type2={item.type2} pay={item.pay} location={item.location} />
      )
    })}
    </div>
    </>
  )
}

export default App
