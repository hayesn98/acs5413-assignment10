import Application from '../models/application';
import AppDesc from '../models/appdesc';

export const APPLICATIONS = [
  new Application('c1', 'Calls', '#b3ffc1ff', require('../assets/phone.png')),
  new Application('c2', 'Camera', 'rgba(204, 204, 204, 1)', require('../assets/camera.png')),
  new Application('c3', 'Messages', '#bee7ffff', require('../assets/messages.png')),
  new Application('c4', 'Music', '#ecbda0ff', require('../assets/music.png')),
  new Application('c5', 'Photos', '#ffbbbbff', require('../assets/photos.png'))
];

export const APPDESCS = [
  new AppDesc(
    'm1',
    ['c1'],
    'Welcome to the Phone application!'
  ),

  new AppDesc(
    'm2',
    ['c2'],
    'Welcome to the Camera application!'
  ),

  new AppDesc(
    'm3',
    ['c3'],
    'Welcome to the Messaging application!'
  ),

  new AppDesc(
    'm4',
    ['c4'],
    'Welcome to the Music application!'
  ),

  new AppDesc(
    'm5',
    ['c5'],
    'Welcome to the Photos application!'
  ),
];
