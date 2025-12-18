import Layout from "@/components/Layout";
import projectShoppa from "@/assets/project-shoppa.jpg";

const Work = () => {
  const projects = [
    {
      title: "Shoppa",
      category: "E-commerce",
      image: projectShoppa,
      description: "Shop smarter Sell Faster Manage Better"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-navy text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium mb-4">
            <span className="italic">Our work speaks for itself</span>—dive into the<br />
            projects that define us
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Discover our cutting-edge projects that are transforming businesses across Rwanda and Africa
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project) => (
              <div key={project.title} className="group">
                <div className="rounded-xl overflow-hidden mb-6 bg-secondary">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <h3 className="font-heading text-2xl font-semibold">{project.title}</h3>
                  <span className="text-muted-foreground text-sm">{project.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Work;
