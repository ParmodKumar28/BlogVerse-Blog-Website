const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const COVER_PRESETS = {
  Tech: [
    { label: "Circuit board", url: unsplash("1518770660439-4636190af475") },
    { label: "Server room", url: unsplash("1558494949-ef010cbdcc31") },
    { label: "Night-side Earth", url: unsplash("1451187580459-43490279c0fa") },
  ],
  Design: [
    { label: "Sketching", url: unsplash("1507238691740-187a5b1d37b8") },
    { label: "Paint in motion", url: unsplash("1541701494587-cb58502866ab") },
    { label: "Type and desk", url: unsplash("1499951360447-b19be8fe80f5") },
  ],
  AI: [
    { label: "Robot", url: unsplash("1485827404703-89b55fcc595e") },
    { label: "Circuit mind", url: unsplash("1620712943543-bcc4688e7485") },
    { label: "Soft waves", url: unsplash("1618005182384-a83a8bd57fbe") },
  ],
  Tutorials: [
    { label: "Code editor", url: unsplash("1555066931-4365d14bab8c") },
    { label: "Laptop code", url: unsplash("1461749280684-dccba630e2f6") },
    { label: "Workbench", url: unsplash("1498050108023-c5249f4df085") },
  ],
  Lifestyle: [
    { label: "Desk", url: unsplash("1499750310107-5fef28a66643") },
    { label: "Coffee", url: unsplash("1495474472287-4d71bcdd2085") },
    { label: "Letter and pen", url: unsplash("1455390582262-044cdead277a") },
  ],
  General: [
    { label: "Notebook", url: unsplash("1488190211105-8b0e65b80b4e") },
    { label: "Glass towers", url: unsplash("1486406146926-c627a92ad1ab") },
    { label: "Team table", url: unsplash("1522202176988-66273c2fd55f") },
  ],
};
