import Movie from '../ts/movie';

test('new movie test', () => {
  const cart = new Movie("name",1,"a","b","c","20");

  expect(cart.name).toBe("name");
});

test('should work with empty strings', () => {
      const emptyMovie = new Movie('', 0, '', '', '', '');
      
      expect(emptyMovie.nameFilm).toBe('');
      expect(emptyMovie.ageFilm).toBe(0);
      expect(emptyMovie.countryFilm).toBe('');
      expect(emptyMovie.sloganFilm).toBe('');
      expect(emptyMovie.genreFilm).toBe('');
      expect(emptyMovie.timeFilm).toBe('');
    });

    test('should work with special characters', () => {
      const specialMovie = new Movie(
        'Movie: "The Best"',
        2023,
        'USA/Canada',
        'Slogan with "quotes"',
        'Sci-Fi/Fantasy',
        '2h 30m'
      );

      expect(specialMovie.nameFilm).toBe('Movie: "The Best"');
      expect(specialMovie.countryFilm).toBe('USA/Canada');
      expect(specialMovie.genreFilm).toBe('Sci-Fi/Fantasy');
    });

   
  