import Image from 'next/image'

export function Partnerships() {
  const partners = [
    {
      name: 'Reliance',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png',
      width: 150,
      height: 60,
      className: 'h-14 w-auto',
    },
    {
      name: 'HCL',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png',
      width: 140,
      height: 40,
      className: 'h-8 w-auto',
    },
    {
      name: 'IBM',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png',
      width: 120,
      height: 42,
      className: 'h-8 w-auto',
    },
    {
      name: 'CRIF',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png',
      width: 150,
      height: 46,
      className: 'h-10 w-auto',
    },
    {
      name: 'ADP',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg',
      width: 120,
      height: 48,
      className: 'h-10 w-auto',
    },
    {
      name: 'Bayer',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg',
      width: 80,
      height: 80,
      className: 'h-20 w-auto',
    },
  ]

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-container px-4">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-text-dark">
            Our Proven <span className="text-blue-600">Partnerships</span>
          </h2>
          <p className="mt-3 text-gray-500">
            Successful Collaborations With the <span className="text-blue-600 font-medium">Industry&apos;s Best</span>
          </p>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1180px] flex-wrap items-end justify-center gap-x-12 gap-y-8 lg:justify-between">
          {partners.map((partner) => (
            <div key={partner.name} className="flex items-end justify-center">
              <Image
                src={partner.logo}
                alt={`${partner.name} logo`}
                width={partner.width}
                height={partner.height}
                className={`${partner.className} object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
