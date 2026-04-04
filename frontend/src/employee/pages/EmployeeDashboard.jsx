import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants } from '../../animations/variants';
import { useLanguage } from '../../hooks/useLanguage';

const EmployeeDashboard = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      className="dashboard-container"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="dashboard-content">
        <h1>{t('employeeDashboard') || "Prashasan Dashboard"}</h1>
        <p>Welcome to the administrative control panel.</p>
      </div>
    </motion.div>
  );
};

export default EmployeeDashboard;
