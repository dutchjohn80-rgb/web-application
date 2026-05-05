import { motion } from "framer-motion"
import { FiCheckCircle } from "react-icons/fi"

import { profile } from "../data/site"

const MotionDiv = motion.div

function Skills() {
  return (
    <section className="section-shell bg-slate-50 dark:bg-slate-950/60">
      <div className="mx-auto grid max-w-[1480px] gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <p className="section-label">Stack</p>
          <h2 className="section-title">Skills that ship real products</h2>
          <p className="section-copy mx-0">
            A practical mix of interface craft, mobile delivery, API integration,
            and product thinking for projects that need to move quickly and still
            feel polished.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((skill, index) => (
            <MotionDiv
              key={skill}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: "easeOut" }}
              className="surface-card flex items-center gap-4 p-5"
            >
              <div className="icon-tile">
                <FiCheckCircle />
              </div>
              <span className="text-lg font-semibold text-slate-900 dark:text-white">{skill}</span>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Skills
