import Image from 'next/image';
              import React from 'react';

              const ImageTextSection: React.FC = () => {
                return (
                  <section className="mt-7 max-w-7xl w-[90%] px-6 mx-auto py-10 space-y-16">
                    {/* Section 2 */}
                    <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-10">
                      {/* Image */}
                      <div className="flex justify-center">
                        <Image
                          src="/img/mannequins/img_MeSeesou.png"
                          alt="Description de l'image"
                          width={385}
                          height={200}
                          className="relative z-10 shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg scale-100 border-2 rounded-lg transition-transform duration-700 ease-in-out hover:scale-105"
                        />

                        <span
                          className="
                            block w-[20%] h-[(0%] bg-[#FFF8F9] shadow-lg absolute top-0 left-5
                            lg:w-[60%] lg:h-[50%] lg:top-[0] lg:leftt-[5rem]
                            md:w-[95%] md:h-[25%] md:top-[30rem] md:leftt-[1rem]
                            sm:w-[90%] sm:h-[50%] sm:top-[0]"
                        ></span>
                      </div>

                      {/* Texte */}
                      <div className="z-10 bg-[#FFF8F9] p-6 rounded-lg shadow-soft max-w-2xl flex-1">
                        <h4 className="text-3xl text-[#333333] font-extrabold mb-4 tracking-wide drop-shadow">
                          FORMATION ET VISITE MÉDICALE
                        </h4>
                        <p className="mb-4 text-xl text-[#6B4E57] transition-all duration-300 hover:text-[#E91E63]">
                          <span className="font-semibold">Aller directement au contact des prescripteurs.</span>
                          C&apos;est ce qu&apos;on appelle la visite médicale. Elle consiste à faire la promotion des médicaments ou de produits par la délivrance d&apos;une information médicale de qualité et à en assurer le bon usage auprès des acteurs de santé.
                        </p>
                        <p className="text-xl text-[#6B4E57] transition-all duration-300 hover:text-[#E91E63]">
                          Avec l&apos;avènement d&apos;internet, la visite médicale change de visage. Les visites virtuelles, ou e-detailing, se développent, permettant des rencontres à distance en visio et répondant au besoin des médecins manquant de temps.
                        </p>
                      </div>
                    </div>

                    {/* Section 1 */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-10 group transition-all duration-700">
                      {/* Image */}
                      <div className="flex justify-center relative">
                        <div className="absolute -inset-2 bg-[#FFF8F9] rounded-[48px] blur-lg opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700"></div>
                        <Image
                          src="/img/Analyse.png"
                          alt="Description de l'image"
                          width={400}
                          height={200}
                          className="relative z-10 shadow-2xl w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg scale-100  border-2 rounded-lg transition-transform duration-700 ease-in-out hover:scale-105"
                        />
                      </div>

                      {/* Texte */}
                      <div className="bg-[#FFF8F9] p-6 rounded-lg shadow-soft flex-1 max-w-2xl z-10">
                        <h4 className="text-3xl text-[#333333] font-extrabold mb-4 tracking-wide drop-shadow">
                          <span className="inline-block">ANALYSE DU MARCHÉ LOCAL</span>
                        </h4>
                        <ul className="list-disc text-xl pl-7 space-y-4 text-[#6B4E57]">
                          <li className="transition-all duration-300  hover:text-[#E91E63]">
                            <span className="font-semibold">Étude du marché et segmentation:</span>
                            Nous identifions les différents segments du marché (hôpitaux publics, cliniques privées, pharmacie de détail, etc.).
                          </li>
                          <li className="transition-all duration-300  hover:text-[#E91E63]">
                            <span className="font-semibold">Analyse des réglementations locales:</span>
                            Se conformer aux réglementations nationales et régionales de chaque pays.
                          </li>
                          <li className="transition-all duration-300  hover:text-[#E91E63]">
                            <span className="font-semibold">Connaissance des acteurs clés:</span>
                            Identifier les professionnels de santé influents, les associations médicales, les grossistes répartiteurs locaux, les pharmacies locales et les institutions gouvernementales.
                          </li>
                        </ul>
                      </div>
                      <span
                        className="
                          block w-[90%] h-[38%] bg-[#FFF8F9] shadow-lg absolute bottom-0 right-5
                          lg:w-[60%] lg:h-[50%] lg:bottom-[0] lg:right-[5rem]
                          md:w-[95%] md:h-[25%] md:bottom-[0] md:right-[1rem]
                          sm:w-[90%] sm:h-[50%] sm:bottom-[0]
                          xs:w-[90%] xs:h-[30%] xs:top-[0]"
                      ></span>
                    </div>
                  </section>
                );
              };

              export default ImageTextSection;