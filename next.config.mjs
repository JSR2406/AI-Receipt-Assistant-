/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript:{ignoreBuildErrors:false},
  images:{unoptimized:true},
  async headers(){return [{source:"/:path*",headers:[
    {key:"Cache-Control",value:"no-store"},
    {key:"Referrer-Policy",value:"no-referrer"},
    {key:"X-Robots-Tag",value:"noindex, nofollow"},
    {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=(), payment=()"},
    {key:"Content-Security-Policy",value:"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"}
  ]}]}
}
export default nextConfig
