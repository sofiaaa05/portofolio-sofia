import React from "react";

function InvolvementSection() {
  const Involvement = [
    {
      image: "", // Tambahkan path gambar organisasi 1
      title: "Surabaya Developers Community",
      desc: "Contribute to the Event Management Division. Responsible for organizing and managing events, workshops, and meetups for the developer community",
      tag: "Organization",
      bg: "bg-blue-100",
    },
    {
      image: "", // Tambahkan path gambar organisasi 2
      title: "Organisasi 2",
      desc: "Deskripsi kegiatan organisasi Anda di sini",
      tag: "Organization",
      bg: "bg-purple-100",
    },
    {
      image: "", // Tambahkan path gambar organisasi 3
      title: "Organisasi 3",
      desc: "Deskripsi kegiatan organisasi Anda di sini",
      tag: "Organization",
      bg: "bg-pink-100",
    },
    {
      image: "", // Tambahkan path gambar organisasi 4
      title: "Organisasi 4",
      desc: "Deskripsi kegiatan organisasi Anda di sini",
      tag: "Organization",
      bg: "bg-yellow-100",
    },
    {
      image: "", // Tambahkan path gambar organisasi 5
      title: "Organisasi 5",
      desc: "Deskripsi kegiatan organisasi Anda di sini",
      tag: "Organization",
      bg: "bg-green-100",
    },
  ];

  return React.createElement(
    "section",
    {
      id: "organizations",
      className:
        "py-20 px-6 md:px-20 bg-gradient-to-b from-white to-blue-50 text-center",
      style: { fontFamily: "Poppins, system-ui, Avenir, Helvetica, Arial, sans-serif" },
    },
    React.createElement(
      "h2",
      {
        className: "text-3xl md:text-4xl font-extrabold text-[#1F1F1F] mb-12",
      },
      "Involvements"
    ),

    // Grid Involvements
    React.createElement(
      "div",
      {
        className:
          "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-6 justify-items-center",
      },
      Involvement.map((item, i) =>
        React.createElement(
          "div",
          {
            key: i,
            className:
              "w-full max-w-xs md:w-64 bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300",
          },
          // Bagian gambar
          React.createElement(
            "div",
            { className: "relative" },
            React.createElement("img", {
              src: item.image,
              alt: item.title,
              className: "w-full h-40 md:h-48 object-cover",
            }),
            // Tag
            React.createElement(
              "span",
              {
                className:
                  "absolute top-3 right-3 text-xs font-semibold bg-white text-[#1F1F1F] py-1 px-3 rounded-full shadow-sm",
              },
              item.tag
            )
          ),
          // Bagian teks
          React.createElement(
            "div",
            { className: "p-5 text-left" },
            React.createElement(
              "h3",
              { className: "text-lg font-bold text-[#1F1F1F] mb-1" },
              item.title
            ),
            React.createElement(
              "p",
              { className: "text-sm text-gray-500 mb-4 text-justify" },
              item.desc
            )
          )
        )
      )
    )
  );
}

export default InvolvementSection;
