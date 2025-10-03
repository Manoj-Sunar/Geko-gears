import { Pagination, Stack } from '@mui/material'
import React from 'react'

const Paginations = () => {
  return (
    <Stack spacing={2}>

      <Pagination count={5} variant="outlined" shape="rounded" />
    </Stack>
  )
}

export default Paginations