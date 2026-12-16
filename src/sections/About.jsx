import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { CountUp } from '../components/CountUp';

const work = [
  { title: 'Building the backend', text: 'REST APIs and server-side logic with Node.js and Express.js, with MongoDB as the primary database. Proper validation, auth and secure API handling, not just the happy path, and optimized for performance.' },
  { title: 'Building the frontend', text: 'React.js for the web and React Native for mobile, wired up to the APIs I build, so I can ship a feature end to end.' },
  { title: 'Deploying it', text: 'Docker containers, CI/CD pipelines with GitHub Actions, Nginx, and deployments on AWS EC2, with working knowledge of Kubernetes.' },
  { title: 'Cloud and storage', text: 'AWS S3 for file storage, AWS DynamoDB, and general backend deployment, including basic cPanel hosting.' },
];

export const About = () => (
  <section id="about" className="py-20 md:py-28 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle title="About me" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-5 text-lg leading-relaxed text-slate-600">
          <p>
            I'm a backend developer from Karachi, Pakistan. Node.js, Express.js and MongoDB are where most of my depth is — API architecture, data modeling and secure, performant server-side logic. I also build the React / React Native frontend on top of my own APIs and handle the DevOps side of shipping them, so I'm comfortable owning a feature end to end, with the backend as the strongest part of that chain.
          </p>
          <p>
            I currently work at Tecxeo Private Limited, building backend features and REST APIs for mobile applications and deploying them on AWS EC2. Before that I interned as a frontend developer at DevelopersHub Corporation, building interfaces with React.js.
          </p>
          <div className="flex gap-12 pt-4">
            <div>
              <span className="block text-4xl font-extrabold text-slate-900"><CountUp value={1} suffix="+" /></span>
              <span className="text-sm text-slate-500">years of experience</span>
            </div>
            <div>
              <span className="block text-4xl font-extrabold text-slate-900"><CountUp value={3} /></span>
              <span className="text-sm text-slate-500">projects shipped</span>
            </div>
          </div>
        </div>

        <dl className="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200">
          {work.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="py-5"
            >
              <dt className="text-lg font-bold text-slate-900">{item.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-slate-600">{item.text}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
