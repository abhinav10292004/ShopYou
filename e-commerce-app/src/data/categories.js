import menswear from '../assets/Category/menswear.png'
import womenswear from '../assets/Category/womenswear.png'
import traditional from '../assets/Category/traditional.png'
import partywear from '../assets/Category/partywear.png'
import casual from '../assets/Category/casual.png'

const categories = [
  {
    id: 1,
    name: "Men's Wear",
    image: menswear,
    buyers: 12500,
    description: "Explore timeless essentials and modern styles crafted for every occasion."
  },
  {
    id: 2,
    name: "Women's Wear",
    image: womenswear,
    buyers: 18700,
    description: "Discover elegant outfits, trendy styles, and everyday fashion favorites."
  },
  {
    id: 3,
    name: "Traditional Wear",
    image: traditional,
    buyers: 9800,
    description: "Celebrate tradition with beautiful ethnic wear and cultural elegance."
  },
  {
    id: 4,
    name: "Party Wear",
    image: partywear,
    buyers: 7600,
    description: "Make every occasion special with stunning party-ready outfits."
  },
  {
    id: 5,
    name: "Casual Wear",
    image: casual,
    buyers: 14800,
    description: "Stay comfortable and stylish with effortless everyday fashion."
  }
];

export default categories;