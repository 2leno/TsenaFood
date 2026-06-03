import { useGetList } from 'react-admin';
import { Card, CardContent, Typography, Grid, Box, CircularProgress } from '@mui/material';
import {
  PeopleAlt as PeopleIcon,
  CheckCircle as ActiveIcon,
  School as InternIcon,
  EuroSymbol as SalaryIcon,
} from '@mui/icons-material';

const DashCard = ({ title, value, loading, icon: Icon, color }: { 
  title: string, 
  value?: number, 
  loading: boolean,
  icon: React.ElementType,
  color: string
}) => (
  <Card 
    sx={{ 
      minWidth: 200, 
      bgcolor: color,
      boxShadow: 3, 
      borderRadius: 3,
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: 6,
      },
    }}
  >
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography sx={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }} gutterBottom>
            {title}
          </Typography>
          <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', color: 'white' }}>
            {loading ? <CircularProgress size={30} sx={{ color: 'white' }} /> : value}
          </Typography>
        </Box>
        <Box 
          sx={{ 
            bgcolor: 'rgba(255,255,255,0.2)', 
            borderRadius: '50%', 
            p: 1.5,
            display: 'flex',
          }}
        >
          <Icon sx={{ fontSize: 40, color: 'white' }} />
        </Box>
      </Box>
    </CardContent>
  </Card>
);

export const Dashboard = () => {
  const { total: totalEmp, isPending: load1 } = useGetList('employees', { 
    pagination: { page: 1, perPage: 1 } 
  });
  const { total: activeEmp, isPending: load2 } = useGetList('employees', { 
    pagination: { page: 1, perPage: 1 }, 
    filter: { active: true } 
  });
  const { total: totalInt, isPending: load3 } = useGetList('interns', { 
    pagination: { page: 1, perPage: 1 } 
  });
  const { total: remInt, isPending: load4 } = useGetList('interns', { 
    pagination: { page: 1, perPage: 1 }, 
    filter: { isRemunerate: true } 
  });

  const stats = [
    { title: 'Total Employés', value: totalEmp, icon: PeopleIcon, color: '#4f46e5' },
    { title: 'Employés Actifs', value: activeEmp, icon: ActiveIcon, color: '#10b981' },
    { title: 'Total Stagiaires', value: totalInt, icon: InternIcon, color: '#f59e0b' },
    { title: 'Stagiaires Rémunérés', value: remInt, icon: SalaryIcon, color: '#ef4444' },
  ];

  return (
    <Box sx={{ mt: 3, p: 3, bgcolor: '#f5f7fa', minHeight: 'calc(100vh - 64px)' }}>
      {/* En-tête du Dashboard */}
      <Box sx={{ mb: 5, textAlign: 'center' }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700, 
            color: '#1e293b',
            mb: 1,
          }}
        >
          Tableau de bord
        </Typography>
        <Typography variant="body1" sx={{ color: '#64748b' }}>
          Bienvenue dans l'espace d'administration Tsena Food
        </Typography>
      </Box>

      {/* Cartes statistiques */}
      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
            <DashCard 
              title={stat.title} 
              value={stat.value} 
              loading={[load1, load2, load3, load4][index]} 
              icon={stat.icon}
              color={stat.color}
            />
          </Grid>
        ))}
      </Grid>

      {/* Section de bienvenue */}
      <Box sx={{ mt: 5 }}>
        <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <Box
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              p: 4,
              color: 'white',
            }}
          >
            <Typography variant="h5" gutterBottom>
              🎉 Bienvenue sur la plateforme
            </Typography>
            <Typography variant="body1">
              Gérez facilement vos employés et stagiaires depuis cette interface.
              Utilisez les menus de navigation pour accéder aux différentes sections.
            </Typography>
          </Box>
        </Card>
      </Box>
    </Box>
  );
};