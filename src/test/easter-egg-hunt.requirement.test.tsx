import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EasterEggHunt } from '../components/EasterEggHunt';
import { readFileSync } from 'node:fs';
import { sideProjects } from '../data/side-projects';
import { sideProjectCardsHtml } from '../data/side-project-cards';
import { SideProjectsPage } from '../components/SideProjectsPage';

const template = readFileSync('src/routes/index.tsx', 'utf8').match(/const html = `([\s\S]*?)`;/)?.[1];

function openHunt() {
  if (!template) throw new Error('Homepage markup is missing');
  const html = template.replace('<!--SIDE_PROJECT_COUNT-->', String(sideProjects.length))
    .replace('<!--SIDE_PROJECT_CARDS-->', () => sideProjectCardsHtml(sideProjects));
  return render(<><div dangerouslySetInnerHTML={{ __html: html }} /><EasterEggHunt /></>);
}
function brand() { return screen.getByRole('link', { name: 'Natewashere — home' }); }
function mark() {
  const svg = brand().querySelector('svg');
  if (!svg) throw new Error('Brand mark is missing');
  return svg;
}
function count(number: number) { expect(screen.getByLabelText(`${number} of 5 discoveries`)).toHaveTextContent(`${number}/5`); }
function pressCode() {
  for (const key of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) fireEvent.keyDown(document.body, { key });
}
beforeEach(() => { localStorage.clear(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('Visitors can discover five Easter eggs with touch or keyboard and keep their progress', () => {
  it('A visitor finds the signature only after clicking the N mark five times', () => {
    openHunt();
    for (let i = 0; i < 4; i++) fireEvent.click(mark());
    count(0);
    fireEvent.click(mark());
    count(1);
    expect(screen.getByRole('status')).toHaveTextContent('Good design leaves a signature. You found mine.');
  });
  it('A keyboard visitor finds the signature by activating the brand five times', () => {
    openHunt();
    for (let i = 0; i < 5; i++) fireEvent.keyDown(brand(), { key: 'Enter' });
    count(1);
  });
  it('A visitor discovers the designated hero block by activating it', () => {
    openHunt(); fireEvent.click(screen.getByRole('button', { name: 'Explore the marked mosaic block' })); count(1);
  });
  it('A visitor discovers the plus after hovering for three seconds, but not earlier', () => {
    vi.useFakeTimers(); openHunt();
    fireEvent.mouseOver(screen.getByRole('button', { name: 'Explore the plus sign' }));
    act(() => vi.advanceTimersByTime(2999)); count(0);
    act(() => vi.advanceTimersByTime(1)); count(1);
  });
  it('A visitor leaving the plus before three seconds does not discover it', () => {
    vi.useFakeTimers(); openHunt();
    const plus = screen.getByRole('button', { name: 'Explore the plus sign' });
    fireEvent.mouseOver(plus); act(() => vi.advanceTimersByTime(1000)); fireEvent.mouseOut(plus);
    act(() => vi.advanceTimersByTime(3000)); count(0);
  });
  it('A touch visitor discovers the plus by tapping it', () => {
    openHunt(); fireEvent.click(screen.getByRole('button', { name: 'Explore the plus sign' })); count(1);
  });
  it('A keyboard visitor discovers the plus by pressing Space', () => {
    openHunt(); fireEvent.keyDown(screen.getByRole('button', { name: 'Explore the plus sign' }), { key: ' ' }); count(1);
  });
  it('A visitor discovers the Playground detail without opening a dashboard', () => {
    openHunt(); fireEvent.click(screen.getByRole('button', { name: 'Explore the Playground question mark' })); count(1);
  });
  it('A visitor discovers the classic code by entering the correct sequence', () => {
    openHunt(); pressCode(); count(1);
  });
  it('A touch visitor enters the classic code using the clue panel buttons', () => {
    openHunt(); fireEvent.click(screen.getByText('Cryptic clues'));
    for (const name of ['Up', 'Up', 'Down', 'Down', 'Left', 'Right', 'Left', 'Right', 'B', 'A']) fireEvent.click(screen.getByRole('button', { name: `Code ${name}` }));
    count(1);
  });
  it('A visitor entering an incorrect sequence does not discover the code', () => {
    openHunt(); fireEvent.keyDown(document.body, { key: 'ArrowUp' }); fireEvent.keyDown(document.body, { key: 'a' }); count(0);
  });
  it('A visitor keeps unique discoveries after returning to the site', () => {
    const view = openHunt();
    fireEvent.click(screen.getByRole('button', { name: 'Explore the marked mosaic block' }));
    fireEvent.click(screen.getByRole('button', { name: 'Explore the marked mosaic block' })); count(1);
    view.unmount(); openHunt(); count(1);
  });
  it('A visitor completing all five discoveries receives the completion message', () => {
    openHunt();
    for (let i = 0; i < 5; i++) fireEvent.click(mark());
    for (const name of ['Explore the marked mosaic block', 'Explore the plus sign', 'Explore the Playground question mark']) fireEvent.click(screen.getByRole('button', { name }));
    pressCode(); count(5);
    expect(screen.getByRole('status')).toHaveTextContent('Curiosity rewarded. Nate was here. So were you.');
  });
  it('A visitor sees the original footer invitation and all five cryptic clues', () => {
    openHunt();
    expect(screen.getByRole('heading', { name: 'HIDDEN IN PLAIN SIGHT' })).toBeInTheDocument();
    expect(screen.getByText('Somewhere within this portfolio are five hidden Easter eggs. Can you spot them all?')).toBeInTheDocument();
    for (const clue of [
      'A signature deserves a second look. Or a fifth.',
      'One block in the opening scene has a little more to say.',
      'Between data and humans, linger for three seconds.',
      'In the Playground, a small question asks for attention.',
      'An old-school sequence: ↑ ↑ ↓ ↓ ← → ← → B A.',
    ]) expect(screen.getByText(clue)).toBeInTheDocument();
  });
  it('A visitor sees each original message for the discovery they make', () => {
    openHunt();
    for (const [name, message] of [
      ['Explore the marked mosaic block', 'Think outside the grid. Even the blocks do.'],
      ['Explore the plus sign', 'The best ideas live at the intersection.'],
      ['Explore the Playground question mark', 'Play is research wearing its weekend clothes.'],
    ] as const) {
      fireEvent.click(screen.getByRole('button', { name }));
      expect(screen.getByRole('status')).toHaveTextContent(message);
    }
    pressCode();
    expect(screen.getByRole('status')).toHaveTextContent('Prototype unlocked. No extra lives required.');
  });
  it('A visitor can dismiss a discovery notice without losing their discovery', () => {
    openHunt(); fireEvent.click(screen.getByRole('button', { name: 'Explore the marked mosaic block' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss discovery message' }));
    expect(screen.getByRole('status')).toBeEmptyDOMElement(); count(1);
  });
  it('A discovery notice clears after seven seconds without losing progress', () => {
    vi.useFakeTimers(); openHunt();
    fireEvent.click(screen.getByRole('button', { name: 'Explore the marked mosaic block' }));
    act(() => vi.advanceTimersByTime(6999));
    expect(screen.getByRole('status')).toHaveTextContent('Think outside the grid. Even the blocks do.');
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('status')).toBeEmptyDOMElement(); count(1);
  });
  it('A returning visitor sees completed progress on the Side Projects page', () => {
    localStorage.setItem('natewashere-discoveries-v1', JSON.stringify(['logo', 'block', 'plus', 'playground', 'konami']));
    render(<SideProjectsPage projects={sideProjects} />);
    count(5);
    expect(screen.getByText('Curiosity rewarded. Nate was here. So were you.')).toBeInTheDocument();
  });
});