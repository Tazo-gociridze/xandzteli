import './style.css'

const Header = () => {
  return (
    <header className="w-full h-15 bg-(--orange-color) px-50">
      <div className="w-full h-full">
           <div className="h-full inline-block">
               <div className="h-full flex justify-center items-center gap-x-3 cursor-pointer">
                <div className="header-logo"></div>
                <h1 className="text-2xl text-(--darkred-color)">ხანძთელი</h1>
               </div>
           </div>
      </div>
    </header>
  )
}

export default Header