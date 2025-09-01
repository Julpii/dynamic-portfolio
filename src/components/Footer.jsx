import { ArrowUp } from "lucide-react"



export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-gradient-to-r from-card via-card/95 to-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-center [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.03)_1px,transparent_0)] [background-size:20px_20px] before:absolute before:top-0 before:left-0 before:right-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-primary/20 before:to-transparent">
      <p className="text-muted-foreground text-sm"> 
        &copy; {new Date().getFullYear()} Dzulfiqar A R. All rights reserved.
      </p>
      <a href="#hero" className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
      <ArrowUp size={20}/>
      </a>
    </footer>
  )
}