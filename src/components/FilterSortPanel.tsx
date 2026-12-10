import React, { ChangeEvent } from 'react';
import { FormControl, InputLabel, Select, MenuItem, TextField, Card, CardContent, Box, SelectChangeEvent, Typography } from '@mui/material';

interface FilterSortPanelProps {
  options: { types: string[]; brands: string[]; colors: string[] };
  filter: string;
  priceRange: number[];
  productType: string;
  brand: string;
  color: string;
  productName: string;
  sortBy: string;
  handleChangeFilter: (event: SelectChangeEvent<string>) => void;
  handleChangePriceRange: (index: number, value: number) => void;
  handleChangeProductType: (event: SelectChangeEvent<string>) => void;
  handleChangeBrand: (event: SelectChangeEvent<string>) => void;
  handleChangeColor: (event: SelectChangeEvent<string>) => void;
  handleChangeProductName: (event: ChangeEvent<HTMLInputElement>) => void;
  handleChangeSortBy: (event: SelectChangeEvent<string>) => void;
}

const FilterSortPanel: React.FC<FilterSortPanelProps> = ({
  options, filter,
  priceRange,
  productType,
  brand,
  color,
  productName,
  sortBy,
  handleChangeFilter,
  handleChangePriceRange,
  handleChangeProductType,
  handleChangeBrand,
  handleChangeColor,
  handleChangeProductName,
  handleChangeSortBy
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
      <Card sx={{ flex: '1 1 20%', width: { xs: '100%', md: 'auto' }, alignSelf: 'flex-start' }}>
        <CardContent>
          <FormControl variant="outlined" sx={{ minWidth: { xs: 0, sm: 180 }, width: '100%', marginBottom: '20px' }}>
            <InputLabel id="filter-stock">Stok Durumu</InputLabel>
            <Select labelId="filter-stock" value={filter} onChange={handleChangeFilter} label="Stok Durumu">
              <MenuItem value="Hepsi">Hepsi</MenuItem>
              <MenuItem value="Mevcut">Mevcut</MenuItem>
              <MenuItem value="Bitti">Bitti</MenuItem>
            </Select>
          </FormControl>
          <FormControl variant="outlined" sx={{ minWidth: { xs: 0, sm: 180 }, width: '100%', marginBottom: '20px' }}>
            <InputLabel id="filter-type">Ürün Türü</InputLabel>
            <Select labelId="filter-type" value={productType} onChange={handleChangeProductType} label="Ürün Türü">
              <MenuItem value="Hepsi">Hepsi</MenuItem>
              {options.types.map(value => <MenuItem key={value} value={value}>{value}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl variant="outlined" sx={{ minWidth: { xs: 0, sm: 180 }, width: '100%', marginBottom: '20px' }}>
            <InputLabel id="filter-brand">Marka</InputLabel>
            <Select labelId="filter-brand" value={brand} onChange={handleChangeBrand} label="Marka">
              <MenuItem value="Hepsi">Hepsi</MenuItem>
              {options.brands.map(value => <MenuItem key={value} value={value}>{value}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl variant="outlined" sx={{ minWidth: { xs: 0, sm: 180 }, width: '100%', marginBottom: '20px' }}>
            <InputLabel id="filter-color">Renk</InputLabel>
            <Select labelId="filter-color" value={color} onChange={handleChangeColor} label="Renk">
              <MenuItem value="Hepsi">Hepsi</MenuItem>
              {options.colors.map(value => <MenuItem key={value} value={value}>{value}</MenuItem>)}
            </Select>
          </FormControl>
          <Typography gutterBottom>Fiyat Aralığı</Typography>
          <Box sx={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <TextField
              label="Min Fiyat"
              variant="outlined"
              type="number"
              value={priceRange[0]}
              onChange={(e) => handleChangePriceRange(0, Number(e.target.value))}
            />
            <TextField
              label="Max Fiyat"
              variant="outlined"
              type="number"
              value={priceRange[1]}
              onChange={(e) => handleChangePriceRange(1, Number(e.target.value))}
            />
          </Box>
        </CardContent>
      </Card>
      <Box sx={{ flex: '1 1 80%' }}>
        <Card sx={{ marginBottom: '20px' }}>
          <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
            <TextField
              label="Ürün Adı"
              variant="outlined"
              value={productName}
              onChange={handleChangeProductName}
              sx={{ flex: 1 }}
            />
            <FormControl variant="outlined" sx={{ minWidth: { xs: 0, sm: 180 }, width: '100%', flex: 1 }}>
              <InputLabel id="filter-sort">Sırala</InputLabel>
              <Select labelId="filter-sort" value={sortBy} onChange={handleChangeSortBy} label="Sırala">
                <MenuItem value="alphabetical">Alfabetik (A-Z)</MenuItem>
                <MenuItem value="alphabetical-desc">Alfabetik (Z-A)</MenuItem>
                <MenuItem value="price-asc">Fiyat (Artan)</MenuItem>
                <MenuItem value="price-desc">Fiyat (Azalan)</MenuItem>
                <MenuItem value="discount-asc">İndirim Oranı (Artan)</MenuItem>
                <MenuItem value="discount-desc">İndirim Oranı (Azalan)</MenuItem>
              </Select>
            </FormControl>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default FilterSortPanel;